import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowLeft, LockKeyhole, UnlockKeyhole, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getGuestDetails, unlockGuestDetails, lockGuestDetails } from "@/lib/guest-details.functions";

const detailsQuery = queryOptions({ queryKey: ["private-guest-details"], queryFn: () => getGuestDetails(), staleTime: 0, gcTime: 0 });

export const Route = createFileRoute("/guest-details")({
  loader: ({ context }) => context.queryClient.ensureQueryData(detailsQuery),
  head: () => ({ meta: [
    { title: "Door Codes & Wi-Fi · Tyra’s Birthday" },
    { name: "description", content: "Private stay details for Tyra’s birthday weekend in Canmore." },
    { property: "og:title", content: "Door Codes & Wi-Fi · Tyra’s Birthday" },
    { property: "og:description", content: "Private stay details for the birthday weekend." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow, noarchive" },
  ] }),
  component: GuestDetailsPage,
});

function GuestDetailsPage() {
  const { data } = useSuspenseQuery(detailsQuery);
  const router = useRouter();
  const { queryClient } = Route.useRouteContext();
  const unlock = useServerFn(unlockGuestDetails);
  const lock = useServerFn(lockGuestDetails);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = new FormData(form).get("password");
    if (typeof password !== "string") return;
    setPending(true);
    setError("");
    try {
      const result = await unlock({ data: { password } });
      if (result.ok) {
        form.reset();
        await queryClient.invalidateQueries({ queryKey: detailsQuery.queryKey });
        await router.invalidate();
      } else setError(result.unavailable ? "Those details are temporarily unavailable. Please ask Julianne." : "That password isn’t right. Try again.");
    } catch { setError("Couldn’t open the details. Please try again."); }
    finally { setPending(false); }
  }

  async function lockAgain() {
    setPending(true);
    try {
      await lock();
      queryClient.setQueryData(detailsQuery.queryKey, { details: null });
      setCopied("");
      await router.invalidate();
    } catch { setError("Couldn’t lock the details. Please try again."); }
    finally { setPending(false); }
  }

  async function copy(label: string, value: string) {
    try { await navigator.clipboard.writeText(value); setCopied(label); }
    catch { setError("Couldn’t copy. You can select the details instead."); }
  }

  const fields = data.details ? [
    { label: "Unit door", value: data.details.doorCode },
    { label: "Building & parkade", value: data.details.buildingCode },
    { label: "Wi-Fi network", value: data.details.wifiName },
    { label: "Wi-Fi password", value: data.details.wifiPassword },
  ] : [];

  return <main className="guest-page page-width">
    <Button asChild variant="ghost" className="guest-back"><Link to="/" hash="guidebook"><ArrowLeft /> Back to the invitation</Link></Button>
    <section className="guest-section">
      <p className="eyebrow text-gold">For the birthday crew</p>
      <h1>Door codes &amp; Wi-Fi</h1>
      {data.details ? <>
        <div className="guest-status"><UnlockKeyhole size={16} /><span>The stay, unlocked</span><Button variant="ghost" disabled={pending} onClick={lockAgain}><LockKeyhole /> Lock</Button></div>
        <dl className="guest-values">{fields.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd><span>{value}</span><Button variant="ghost" size="icon" aria-label={`Copy ${label.toLowerCase()}`} title={`Copy ${label.toLowerCase()}`} onClick={() => copy(label, value)}>{copied === label ? <Check /> : <Copy />}</Button></dd></div>)}</dl>
        <p className="guest-note">Unit 403 · Floor 4<br />Wake the door keypad with the back of your hand before entering the code.</p>
      </> : <form onSubmit={submit} className="guest-form">
        <LockKeyhole className="text-gold" size={22} strokeWidth={1.3} />
        <label htmlFor="guest-password">Guest password</label>
        <input id="guest-password" name="password" type="password" autoComplete="current-password" required maxLength={256} aria-describedby={error ? "guest-error" : undefined} />
        <Button type="submit" disabled={pending} className="guest-unlock"><UnlockKeyhole />{pending ? "Opening…" : "Unlock"}</Button>
        <p className="guest-hint">No password? Ask Julianne.</p>
      </form>}
      {error && <p id="guest-error" role="alert" className="guest-error">{error}</p>}
    </section>
  </main>;
}