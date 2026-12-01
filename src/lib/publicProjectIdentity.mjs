/** Public project identity checks must stay independent from private pricing data. */
export function isHopkinsPublicProject(tenantSlug, projectSlug) {
  return tenantSlug === "hopkins-grove" && projectSlug === "hopkins-grove";
}
