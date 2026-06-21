export const FILTER_TABS = ["all", "web", "ecommerce", "landing"] as const;
export type FilterTab = (typeof FILTER_TABS)[number];
