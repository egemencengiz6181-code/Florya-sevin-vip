export const SERVICE_SLUGS = [
  '5-sinif',
  '6-sinif',
  '7-sinif',
  '8-sinif',
  '9-sinif',
  '10-sinif',
  '11-sinif',
  '12-sinif',
  'mezun',
  'deneme-kulubu',
  'ozel-ders',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(slug);
}
