import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDown, ArrowRight, Mountain, MapPin, Car, Waves, Moon, Coffee, Check, LockKeyhole } from "lucide-react";
import { MapDirections } from "@/components/map-directions";
import { invitation } from "@/lib/invitation";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tyra’s Birthday · November 28 — Fun Is the Way" },
      { name: "description", content: "A birthday escape to Yora Nordic Spa Kananaskis. November 28, 2026: Calgary around 12:30pm, a 2pm spa session, dinner and a cozy overnight. RSVP for Tyra’s birthday." },
      { property: "og:title", content: "Tyra’s Birthday 🌻 — In the Mountains" },
      { property: "og:description", content: "November 28 · Calgary to Yora Nordic Spa Kananaskis · A chill birthday overnight with the group chat. Stay in Canmore covered as a birthday gift. RSVP with Tally." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const timeline = [
  { time: `By ${invitation.departureLabel}`, title: "Departures", icon: Car, note: `We’re meeting at ${invitation.meetUpPlace} by ${invitation.departureLabel} and carpooling out from there.` },
  { time: `By ${invitation.spaSlotLabel}`, title: "Spa and chill", icon: Waves, note: "Towels, spa shoes, robe, and lockers provided. Sun hopefully too." },
  { time: "Whenever we’re ready", title: "Check in", icon: Moon, note: <><strong>Your accommodation is already taken care of, and it’s my gift</strong> — {invitation.accommodationArticle} {invitation.accommodationKind} in Canmore, about 40 minutes from the spa; the address is just below.</> },
  { time: "Until hopefully-not-so-late", title: "Dinner", icon: Check, note: "Good food, a gentle night, I think. We’re prepping dinner at the Airbnb — just bring yourself." },
  { time: "Sunday, November 29", title: "Brunch", icon: Coffee, note: "Really loose — maybe brunch, maybe a short hike. Check out by 11am, then the day’s yours." },
];


function Index() {
  return (
    <main>
      <section className="birthday-hero">
        <img src={hero} alt="Steaming outdoor spa pools surrounded by snowy Kananaskis pines" width={1920} height={1088} fetchPriority="high" className="hero-photo" />
        <div className="hero-veil" />
        <div className="hero-content page-width animate-rise">
          <p className="eyebrow text-gold">⸻ Well, it’s that time of the year</p>
          <h1>Tyra’s birthday 🌻<br /><em>In the Mountains</em></h1>
          <div className="details-block"><div className="detail"><p className="eyebrow text-gold">When</p><p>November 28 – 29</p></div><div className="detail"><p className="eyebrow text-gold">Where</p><p>Kananaskis</p></div><div className="detail"><p className="eyebrow text-gold">Theme</p><p>Spa + mountain maxxing</p></div><div className="detail detail-rsvp"><a className="details-rsvp" href={invitation.tallyUrl} target="_blank" rel="noreferrer">RSVP <ArrowUpRight size={13} aria-hidden="true" /></a></div></div>
          <a href="#the-day" className="hero-scroll"><ArrowDown size={15} aria-hidden="true" /> See the plan</a>
        </div>
      </section>



      <Journey />

      <section className="day-section page-width" id="the-day">
        <div className="day-heading"><p className="eyebrow text-gold">November 28 → 29</p><h2>The plan<br /><em>Vibe-based</em></h2></div>
        <ol className="timeline">{timeline.map(({ time, title, note, icon: Icon }, index) => <li key={title}><div className="timeline-mark"><Icon size={18} strokeWidth={1.3} aria-hidden="true" /></div><div className="timeline-content"><span className="timeline-time">{time}</span><h3>{title}</h3><p>{note}</p></div><span className="timeline-number">0{index + 1}</span></li>)}</ol>
      </section>



      <section className="guide-section page-width" id="guidebook">
        <div className="guide-heading"><p className="eyebrow text-gold">The stay</p><h2>What to bring<br /><em>and what to know</em></h2></div>
        <div className="guide-body">
          <p className="guide-copy">Bring a swimsuit, a set of pajamas, and a non-glass water bottle.</p>
          <div className="stay-facts">
            <div className="stay-fact"><p className="eyebrow text-gold">Check-in</p><p>{invitation.checkInLabel}</p></div>
            <div className="stay-fact"><p className="eyebrow text-gold">Check-out</p><p>{invitation.checkOutLabel}</p></div>
            <div className="stay-fact"><p className="eyebrow text-gold">The unit</p><p>{invitation.stayUnit}</p></div>
            <div className="stay-fact"><p className="eyebrow text-gold">Parking</p><p>Stall {invitation.parkingStall} · underground</p></div>
          </div>
          <p className="stay-parking">The second car can use visitor stalls {invitation.visitorParkingStalls.first}–{invitation.visitorParkingStalls.last} ({invitation.visitorParkingStalls.location}, not in the parkade). They’re first come, first served and may fill up. Nearby street parking is a {invitation.streetParkingWalkMinutes.min}–{invitation.streetParkingWalkMinutes.max} minute walk.</p>
          <p className="stay-parking">{invitation.parkingFallback}</p>
          <p className="stay-parking">The parkade ceiling is {invitation.parkadeHeight}.{!invitation.parkingRegistrationRequired && !invitation.parkingPaymentRequired && ' No parking registration or payment is needed at this time, per the host.'}</p>
          <div><p className="eyebrow text-gold">Finding the building</p><p className="stay-parking">{invitation.arrivalDirections}</p></div>
          <div><p className="eyebrow text-gold">Up to the Airbnb</p><p className="stay-parking">{invitation.elevatorDirections}</p></div>
          <p className="guide-copy">House rules and more parking details are in the guidebook.</p>
          <a className="guide-link" href={invitation.guidebookUrl} target="_blank" rel="noreferrer">Open the guidebook <ArrowUpRight size={13} aria-hidden="true" /></a>
          <Button asChild variant="outline" className="guide-link"><Link to="/guest-details"><LockKeyhole size={14} /> Door codes &amp; Wi-Fi</Link></Button>
          <div className="stay-address"><p className="eyebrow text-gold">The address</p><p className="stay-address-line">{invitation.accommodationAddress}</p><MapDirections googleUrl={invitation.accommodationDirectionsUrl} appleUrl={invitation.accommodationAppleDirectionsUrl} className="stay-directions" /></div>
        </div>
      </section>

      <div className="closing-band"><section id="rsvp" className="rsvp-section page-width"><Mountain className="rsvp-mountain" size={40} strokeWidth={1} aria-hidden="true" /><span className="rsvp-date"><strong>See you in the Mountains.</strong><span>November 28 – 29 · Tyra’s Birthday</span></span></section>

      </div>
    </main>
  );
}

function Journey() {

  return (
    <section className="journey-section" id="the-drive">
      <div className="page-width">
        <div className="meet-block">
          <div className="meet-copy">
            <p className="eyebrow text-gold">Meet here</p>
            <h3>{invitation.meetUpPlace}</h3>
            <p className="meet-address">{invitation.meetUpAddress}</p>
            <p className="meet-time">By {invitation.departureLabel}</p>
            <MapDirections googleUrl={invitation.meetUpDirectionsUrl} appleUrl={invitation.meetUpAppleDirectionsUrl} className="meet-directions" />
          </div>
          <div className="meet-map">
            <iframe title="Map pinning the meetup address in Calgary" src={invitation.meetUpMapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>

        <div className="carpool-block" aria-label="Carpool plan">
          <div className="carpool-heading">
            <p className="eyebrow text-gold">The carpool</p>
            <p>Two cars, everyone sorted</p>
          </div>
          <div className="carpool-grid">
            {invitation.carpool.map(({ car, driver, pickup }) => (
              <div className="carpool-card" key={car}>
                <Car size={22} strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <p className="carpool-car">{car}</p>
                  <h4>{driver} driving</h4>
                  <p className="carpool-pickup">{pickup}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="route-line">
          <div className="route-origin"><MapPin size={24} strokeWidth={1.2} /><h3>Calgary</h3><span>Leave around {invitation.departureLabel}</span></div>
          <div className="route-middle"><span>HWY 1 → HWY 40 SOUTH</span><div className="route-track"><Car size={22} /><ArrowRight size={22} /></div><span>~100 KM · ~1 HR 15 MIN</span></div>
          <div className="route-destination"><Mountain size={24} strokeWidth={1.2} /><h3>Yora Nordic Spa</h3><span>Arrive by {invitation.spaSlotLabel}</span></div>
        </div>
        <div className="drive-note"><span>Kananaskis charges a conservation pass — $15 per vehicle per day. Carpools are a W.</span></div>
        <div className="map-frame"><iframe title="Map from Calgary to Yora Nordic Spa Kananaskis" src="https://www.google.com/maps?saddr=Calgary,+AB&daddr=Yora+Nordic+Spa,+Kananaskis+Village,+AB&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        <MapDirections googleUrl={invitation.spaDirectionsUrl} appleUrl={invitation.spaAppleDirectionsUrl} className="directions-link" />
      </div>
    </section>
  );
}
