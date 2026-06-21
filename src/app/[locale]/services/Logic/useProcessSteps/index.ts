export const PROCESS_STEPS = ["step1", "step2", "step3", "step4"] as const;
export type ProcessStep = (typeof PROCESS_STEPS)[number];
