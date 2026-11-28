import { describe, expect, it } from 'vitest';
import { isAppleMobile } from '@/lib/map-links';

describe('Apple Maps availability', () => {
  it('offers Apple Maps on iPhones and iPads, including desktop-mode iPads', () => {
    expect(isAppleMobile('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5)).toBe(true);
    expect(isAppleMobile('Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)', 5)).toBe(true);
    expect(isAppleMobile('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)', 5)).toBe(true);
  });
  it('preserves direct Google Maps links on Android and desktop', () => {
    expect(isAppleMobile('Mozilla/5.0 (Linux; Android 15)', 5)).toBe(false);
    expect(isAppleMobile('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)', 0)).toBe(false);
    expect(isAppleMobile('Mozilla/5.0 (Windows NT 10.0)', 0)).toBe(false);
  });
});