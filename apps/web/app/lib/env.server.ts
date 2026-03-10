import { z } from "zod";

const schema = z.object({
  MOCKS: z.literal("true").optional(),
  NODE_ENV: z.enum(["production", "development", "test"] as const),
});

export function init() {
  const parsed = schema.safeParse(process.env);
  if (parsed.success === false) {
    console.error("Invalid environment variables");
    throw new Error("Invalid environment variables");
  }
}

export function getEnv() {
  return {
    MODE: process.env.NODE_ENV,
  };
}

declare global {
  var ENV: ReturnType<typeof getEnv>;
}
