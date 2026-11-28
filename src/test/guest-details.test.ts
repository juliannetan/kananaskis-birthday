import { describe, expect, it } from "vitest";
import { passwordMatches, privateDetails, guestSessionConfig } from "../lib/guest-details.server";

describe("private guest details", () => {
  const sample = { doorCode: "test-door", buildingCode: "test-building", wifiName: "test-network", wifiPassword: "test-wifi" };
  it("rejects incorrect passwords including different lengths", () => {
    expect(passwordMatches("wrong", "sample-password")).toBe(false);
    expect(passwordMatches("", "sample-password")).toBe(false);
    expect(passwordMatches("sample-password", "sample-password")).toBe(true);
  });
  it("never returns private content to a locked guest", () => {
    expect(privateDetails(false, JSON.stringify(sample))).toBeNull();
    expect(privateDetails(false, undefined)).toBeNull();
  });
  it("returns the access codes and Wi-Fi only after unlocking", () => {
    expect(privateDetails(true, JSON.stringify(sample))).toEqual(sample);
  });
  it("fails closed if private content is missing or invalid", () => {
    expect(() => privateDetails(true, undefined)).toThrow("temporarily unavailable");
    expect(() => privateDetails(true, "{}")).toThrow("temporarily unavailable");
  });
  it("keeps the unlock in a secure HTTP-only session for 12 hours", () => {
    const config = guestSessionConfig("test-session-key");
    expect(config.maxAge).toBe(43200);
    expect(config.cookie).toEqual({ httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  });
});