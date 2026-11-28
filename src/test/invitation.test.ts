import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const pageSource = readFileSync(path.resolve(process.cwd(), 'src/routes/index.tsx'), 'utf8');
const guestPageSource = readFileSync(path.resolve(process.cwd(), 'src/routes/guest-details.tsx'), 'utf8');
import { invitation } from '@/lib/invitation';

describe('Birthday invitation requirements', () => {
  it('holds the event on Saturday November 28, 2026', () => {
    expect(invitation.date).toBe('2026-11-28');
    expect(new Date(`${invitation.date}T12:00:00Z`).getUTCDay()).toBe(6);
  });
  it('leaves Calgary around 12:30pm and reaches the spa by 2pm', () => {
    expect(invitation.departureHour).toBe(12);
    expect(invitation.departureMinute).toBe(30);
    expect(invitation.departureLabel).toBe('12:30pm');
    const minutesAtSpa = invitation.arrivalHour * 60 + invitation.arrivalMinute - (invitation.departureHour * 60 + invitation.departureMinute);
    expect(invitation.arrivalHour).toBe(14);
    expect(invitation.arrivalMinute).toBe(0);
    expect(minutesAtSpa).toBeGreaterThanOrEqual(75);
    expect(minutesAtSpa).toBeLessThanOrEqual(105);
  });
  it('has the host covering the stay in Canmore, a 40 minute ride away', () => {
    expect(invitation.accommodationCovered).toBe(true);
    expect(invitation.accommodationTown).toBe('Canmore');
    expect(invitation.accommodationDriveMinutes).toBe(40);
  });
  it('prints the Airbnb address in Canmore with directions to it', () => {
    expect(invitation.accommodationAddress).toBe('1730 Bow Valley Trail, Canmore, Alberta T1W 2X3');
    expect(pageSource).toContain('invitation.accommodationAddress');
    expect(pageSource).toContain('stay-address-line');
    expect(pageSource).not.toContain('I’ll send the address closer to the date');
    expect(invitation.accommodationDirectionsUrl).toBe('https://www.google.com/maps/dir/?api=1&destination=1730+Bow+Valley+Trail,+Canmore,+AB+T1W+2X3&travelmode=driving');
    expect(invitation.accommodationAppleDirectionsUrl).toBe('https://maps.apple.com/?daddr=1730+Bow+Valley+Trail,+Canmore,+AB+T1W+2X3&dirflg=d');
  });

  it('no longer asks guests to book the spa pass — everyone has booked', () => {
    expect(pageSource).not.toContain('$173');
    expect(pageSource).not.toContain('Book the');
    expect(pageSource).not.toContain('spaBookingUrl');
  });
  it('drops the old-name note from the drive section', () => {
    expect(pageSource).not.toContain('Same place, new name');
    expect(pageSource).not.toContain('Kananaskis Nordic Spa.');
    expect(pageSource).toContain('conservation pass');
  });
  it('still arrives at the spa at 2pm', () => {
    expect(invitation.spaSlotLabel).toBe('2pm');
    expect(invitation.arrivalHour).toBe(14);
    expect(invitation.arrivalMinute).toBe(0);
  });
  it('puts dinner at the rental itself, in the Canmore Airbnb, and keeps the hot pot a surprise', () => {
    expect(invitation.accommodationKind).toBe('Airbnb');
    expect(invitation.accommodationArticle).toBe('an');
    expect(pageSource).toContain('invitation.accommodationKind');
    expect(pageSource).toContain('We’re prepping dinner at the Airbnb — just bring yourself.');
    expect(pageSource.toLowerCase()).not.toContain('hot pot');
    expect(pageSource.toLowerCase()).not.toContain('hotpot');
  });
  it('prints check-in, check-out, the unit and parking, and keeps the codes off the page', () => {
    expect(invitation.checkInLabel).toBe('From 4:00pm');
    expect(invitation.checkOutLabel).toBe('By 11:00am');
    expect(invitation.stayUnit).toBe('Unit 403, floor 4');
    expect(invitation.parkingStall).toBe('15');
    expect(pageSource).toContain('invitation.checkInLabel');
    expect(pageSource).toContain('invitation.checkOutLabel');
    expect(pageSource).toContain('invitation.stayUnit');
    expect(pageSource).toContain('invitation.parkingStall');
    expect(pageSource).not.toContain('5826');
    expect(pageSource).not.toContain('461936');
    expect(pageSource.toLowerCase()).not.toContain('hydeaway403');
    expect(pageSource).not.toContain('GY-93XVmwtC');
  });
  it('limits visitor parking to outdoor stalls 24 through 34', () => {
    expect(invitation.visitorParkingStalls).toEqual({ first: 24, last: 34, location: 'outdoors only' });
  });
  it('allows a two to five minute walk from nearby street parking', () => {
    expect(invitation.streetParkingWalkMinutes).toEqual({ min: 2, max: 5 });
  });
  it('does not authorize unassigned underground parking without host confirmation', () => {
    expect(invitation.parkingSecondCar).not.toContain('empty underground stall');
    expect(invitation.parkingSecondCar).not.toContain('paid lot');
  });
  it('requires no registration for dedicated stall 15 at the time of the stay', () => {
    expect(invitation.parkingStall).toBe('15');
    expect(invitation.parkingRegistrationRequired).toBe(false);
  });
  it('requires no payment for dedicated stall 15 at the time of the stay', () => {
    expect(invitation.parkingStall).toBe('15');
    expect(invitation.parkingPaymentRequired).toBe(false);
  });
  it('keeps Sunday loose but honest about the 11am check-out', () => {
    expect(pageSource).toContain('Check out by 11am');
    expect(pageSource).not.toContain('leave as late as we’d like');
  });
  it('links the Kananaskis conservation pass purchase page from the drive note', () => {
    expect(invitation.conservationPassUrl).toBe('https://conservationpass.alberta.ca/kcp');
    expect(pageSource).toContain('invitation.conservationPassUrl');
    expect(pageSource).toContain('drive-pass-link');
  });
  it('sends RSVP to the published Tally form', () => {
    expect(invitation.tallyUrl).toBe('https://tally.so/r/RWKekP');
  });
  it('links the stay guidebook and never promises questions the page doesn’t ask', () => {
    expect(invitation.guidebookUrl).toBe('https://guide.touchstay.com/guest/bxaG3PomW6bIl');
    expect(pageSource).not.toContain('Questions<br />');
    expect(pageSource).toContain('What to bring');
    expect(pageSource).toContain('and what to know');
  });
  it('meets at Evett’s place by 12:30pm before carpooling out', () => {
    expect(invitation.meetUpPlace).toBe('Evett’s place');
    expect(invitation.departureLabel).toBe('12:30pm');
  });
  it('organizes the two cars and their pickups', () => {
    expect(invitation.carpool).toEqual([
      { car: 'Evett’s car', driver: 'Julianne', pickup: 'Marinel picks up Tyra at 12:00pm' },
      { car: 'Jolois’s car', driver: 'Jolois', pickup: 'Jolois picks up Bianca at 11:45am' },
    ]);
  });
  it('pins the meetup address in Calgary', () => {
    expect(invitation.meetUpAddress).toBe('6720 Temple Drive Northeast, Calgary');
    expect(invitation.meetUpMapUrl).toContain('6720+Temple+Drive+NE');
    expect(invitation.meetUpDirectionsUrl).toContain('destination=6720+Temple+Drive+NE');
  });
  it('sends map taps to the Google Maps app on a phone', () => {
    expect(invitation.meetUpDirectionsUrl).toBe('https://www.google.com/maps/dir/?api=1&destination=6720+Temple+Drive+NE,+Calgary,+AB&travelmode=driving');
    expect(invitation.spaDirectionsUrl).toBe('https://www.google.com/maps/dir/?api=1&origin=Calgary,+AB&destination=Yora+Nordic+Spa,+Kananaskis+Village,+AB&travelmode=driving');
    expect(pageSource).toContain('invitation.spaDirectionsUrl');
    expect(pageSource).not.toContain('target="_blank" rel="noreferrer">Open directions');
  });
  it('offers Apple Maps driving directions to the same meetup and spa', () => {
    const meetup = new URL(invitation.meetUpAppleDirectionsUrl);
    const spa = new URL(invitation.spaAppleDirectionsUrl);
    expect(meetup.hostname).toBe('maps.apple.com');
    expect(meetup.searchParams.get('daddr')).toBe('6720 Temple Drive NE, Calgary, AB');
    expect(meetup.searchParams.get('dirflg')).toBe('d');
    expect(spa.hostname).toBe('maps.apple.com');
    expect(spa.searchParams.get('daddr')).toBe('Yora Nordic Spa, Kananaskis Village, AB');
    expect(spa.searchParams.get('dirflg')).toBe('d');
  });
  it('tells guests without the password to ask me', () => {
    expect(guestPageSource).toContain('No password? Ask me.');
    expect(guestPageSource).toContain('guest-hint');
    expect(guestPageSource).not.toContain('Julianne');
  });
});
