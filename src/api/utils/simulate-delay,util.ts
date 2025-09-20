export const simulateDelayUtil = (ms = 1_000) => new Promise((resolve) => setTimeout(resolve, ms));
