import { describe, expect, it } from 'vitest';
import { getRemaining } from '../../src/sections/FooterCountdown';

describe('FooterCountdown getRemaining', () => {
  const TARGET_ISO = '2027-10-13T09:00:00-04:00'; // 2027-10-13T13:00:00Z

  it('computes exact days, hours, minutes, and seconds before target date', () => {
    const targetMs = new Date(TARGET_ISO).getTime();
    const nowMs = targetMs - (3 * 86400 + 5 * 3600 + 12 * 60 + 45) * 1000;
    const state = getRemaining(TARGET_ISO, nowMs);

    expect(state).toEqual({
      finished: false,
      days: 3,
      hours: 5,
      minutes: 12,
      seconds: 45,
    });
  });

  it('returns finished=true at exact target timestamp boundary', () => {
    const targetMs = new Date(TARGET_ISO).getTime();
    expect(getRemaining(TARGET_ISO, targetMs)).toEqual({
      finished: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });

  it('returns finished=true when target timestamp has passed', () => {
    const targetMs = new Date(TARGET_ISO).getTime();
    expect(getRemaining(TARGET_ISO, targetMs + 60_000)).toEqual({
      finished: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });

  it('returns finished=true cleanly on invalid date input', () => {
    expect(getRemaining('not-a-date', Date.now())).toEqual({
      finished: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });
});
