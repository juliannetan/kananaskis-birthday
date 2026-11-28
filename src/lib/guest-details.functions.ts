import { createServerFn } from "@tanstack/react-start";
import { useSession, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";

type GuestSession = { unlocked?: boolean };

export const getGuestDetails = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const key = process.env['GUEST_DETAILS_SESSION_SECRET'];
  if (!key) return { details: null };
  const { guestSessionConfig, privateDetails } = await import("./guest-details.server");
  const session = await useSession<GuestSession>(guestSessionConfig(key));
  return { details: privateDetails(session.data.unlocked === true, process.env['GUEST_DETAILS_PRIVATE']) };
});

export const unlockGuestDetails = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ password: z.string().min(1).max(256) }).parse(input))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const expected = process.env['GUEST_DETAILS_PASSWORD'];
    const key = process.env['GUEST_DETAILS_SESSION_SECRET'];
    if (!expected || !key) return { ok: false, unavailable: true };
    const { passwordMatches, guestSessionConfig } = await import("./guest-details.server");
    if (!passwordMatches(data.password, expected)) return { ok: false, unavailable: false };
    const session = await useSession<GuestSession>(guestSessionConfig(key));
    await session.update({ unlocked: true });
    return { ok: true, unavailable: false };
  });

export const lockGuestDetails = createServerFn({ method: "POST" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const key = process.env['GUEST_DETAILS_SESSION_SECRET'];
  if (key) {
    const { guestSessionConfig } = await import("./guest-details.server");
    const session = await useSession<GuestSession>(guestSessionConfig(key));
    await session.clear();
  }
  return { ok: true };
});