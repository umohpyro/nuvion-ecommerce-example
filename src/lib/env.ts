import "server-only";

export class ConfigError extends Error {}

/**
 * Server-side configuration that is the same for every visitor. Nuvion keys are not here: each visitor
 * brings their own on the Settings page, and they live in that visitor's sealed cookie (src/lib/config.ts).
 */
export const env = {
};
