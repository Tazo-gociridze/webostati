export const STATS_DATA = [
  { value: "50+",  key: "projects" as const },
  { value: "40+",  key: "clients"  as const },
  { value: "5+",   key: "years"    as const },
  { value: "24/7", key: "support"  as const },
] as const;

export type StatKey = (typeof STATS_DATA)[number]["key"];
