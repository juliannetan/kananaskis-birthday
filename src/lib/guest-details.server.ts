import { createHash, timingSafeEqual } from "node:crypto";
import { guestDetailsSchema } from "./guest-details";

export function passwordMatches(input: string, expected: string) {
  return timingSafeEqual(
    createHash("sha256").update(input, "utf8").digest(),
    createHash("sha256").update(expected, "utf8").digest(),
  );
}

export function privateDetails(unlocked: boolean, stored: string | undefined) {
  if (!unlocked) return null;
  if (!stored) throw new Error("Guest details are temporarily unavailable");
  try {
    return guestDetailsSchema.parse(JSON.parse(stored));
  } catch {
    throw new Error("Guest details are temporarily unavailable");
  }
}

export function guestSessionConfig(password: string) {
  return {
    password,
    name: "guest-details",
    maxAge: 60 * 60 * 12,
    cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" },
  };
}