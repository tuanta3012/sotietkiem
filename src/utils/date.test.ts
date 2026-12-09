import { describe, expect, it } from 'vitest';
import { formatVietnamDate, formatVietnamDateTime, getVietnamDateISO, getVietnamYear } from './date';
import { getDaysBetween } from './calculator';

describe('getVietnamDateISO', () => {
  it('returns the calendar date in Vietnam rather than UTC', () => {
    expect(getVietnamDateISO(new Date('2026-10-30T17:00:00.000Z'))).toBe('2026-10-31');
  });

  it('changes date at midnight in Vietnam', () => {
    expect(getVietnamDateISO(new Date('2026-10-30T16:59:59.999Z'))).toBe('2026-10-30');
    expect(getVietnamDateISO(new Date('2026-10-30T17:00:00.000Z'))).toBe('2026-10-31');
  });
});

describe('Vietnam date and time formatting', () => {
  it('formats dates in Vietnamese day/month/year order in Vietnam time', () => {
    expect(formatVietnamDate(new Date('2026-10-30T17:00:00.000Z'))).toBe('31/10/2026');
    expect(formatVietnamDate('2026-02-03')).toBe('03/02/2026');
    expect(formatVietnamDate('2026-02-30')).toBe('');
  });

  it('formats timestamps using Vietnam time and a 24-hour clock', () => {
    expect(formatVietnamDateTime('2026-10-30T17:00:00.000Z')).toBe('31/10/2026 00:00:00');
  });

  it('uses the Vietnam calendar year at the year boundary', () => {
    expect(getVietnamYear(new Date('2026-12-31T17:00:00.000Z'))).toBe(2027);
  });

  it('calculates whole calendar days without depending on the device timezone', () => {
    expect(getDaysBetween('2026-10-30', '2026-10-31')).toBe(1);
    expect(getDaysBetween('2026-10-31', '2026-10-30')).toBe(-1);
  });
});
