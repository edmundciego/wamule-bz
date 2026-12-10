import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

type HopkinsDisplayRenditions = {
  publishedRaster: string;
  native: string;
  overview: { width: number; url: string }[];
};

declare const __HOPKINS_DISPLAY_RENDITIONS__: HopkinsDisplayRenditions | null;

const NATIVE_ZOOM = 2;

export function hasHopkinsDisplayRaster(source: string | null): boolean {
  const assets = __HOPKINS_DISPLAY_RENDITIONS__;
  if (!assets || !source) return false;
  try {
    return new URL(source).pathname.endsWith(`/maps/${assets.publishedRaster}`);
  } catch {
    return false;
  }
}

export function useHopkinsDisplayRaster(
  source: string | null,
  frame: RefObject<SVGSVGElement | null>,
  ready: boolean,
  zoom: number,
) {
  const assets = hasHopkinsDisplayRaster(source) ? __HOPKINS_DISPLAY_RENDITIONS__ : null;
  const [framePixels, setFramePixels] = useState(0);
  const [loaded, setLoaded] = useState<{ source: string | null; url: string; cleaned: boolean } | null>(null);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!assets || !ready || !element) return;
    function measure() {
      if (element) setFramePixels(Math.ceil(element.getBoundingClientRect().width * window.devicePixelRatio));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [assets, frame, ready]);

  const overview = assets?.overview.find(({ width }) => width >= framePixels)
    ?? assets?.overview[assets.overview.length - 1];
  const requested = ready && assets && (zoom >= NATIVE_ZOOM ? assets.native : framePixels > 0 ? overview?.url : null);

  useEffect(() => {
    if (!requested) return;
    const image = new Image();
    image.onload = () => setLoaded({ source, url: requested, cleaned: true });
    image.onerror = () => {
      if (source) setLoaded((last) => last?.source === source && last.cleaned ? last : { source, url: source, cleaned: false });
    };
    image.src = requested;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [requested, source]);

  if (!assets) return { url: source, cleaned: false };
  return loaded?.source === source ? loaded : { url: null, cleaned: true };
}
