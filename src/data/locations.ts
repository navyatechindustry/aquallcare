import { LOCATIONS_PART_1 } from "./locations/part1";
import { LOCATIONS_PART_2 } from "./locations/part2";
import type { LocationProfile } from "./locations/types";

export type { LocationProfile, LocalTestimonial } from "./locations/types";

export const ALL_LOCATIONS: LocationProfile[] = [
  ...LOCATIONS_PART_1,
  ...LOCATIONS_PART_2,
];

export function getLocationBySlug(slug: string): LocationProfile | undefined {
  return ALL_LOCATIONS.find((loc) => loc.slug === slug);
}
