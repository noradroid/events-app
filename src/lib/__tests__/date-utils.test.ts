import { describe, it, expect } from 'vitest';
import { daysUntil, formatCountdown, formatDate } from '../date-utils';

describe('daysUntil', () => {
  it('returns positive for future dates', () => {
    const future = new Date();
    future.setDate(future.getDate() + 10);
    expect(daysUntil(future.toISOString())).toBeGreaterThanOrEqual(9);
    expect(daysUntil(future.toISOString())).toBeLessThanOrEqual(11);
  });

  it('returns negative for past dates', () => {
    const past = new Date();
    past.setDate(past.getDate() - 5);
    expect(daysUntil(past.toISOString())).toBeLessThan(0);
  });

  it('returns 0 or 1 for today', () => {
    const today = new Date();
    today.setHours(23, 59, 59);
    const result = daysUntil(today.toISOString());
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(1);
  });
});

describe('formatCountdown', () => {
  it('returns "Today" for today', () => {
    const now = new Date();
    now.setHours(23, 59, 0);
    const result = formatCountdown(now.toISOString());
    expect(['Today', 'Tomorrow']).toContain(result);
  });

  it('returns days format for future dates', () => {
    const future = new Date();
    future.setDate(future.getDate() + 15);
    const result = formatCountdown(future.toISOString());
    expect(result).toMatch(/\d+ days/);
  });

  it('returns "ago" for past dates', () => {
    const past = new Date();
    past.setDate(past.getDate() - 10);
    const result = formatCountdown(past.toISOString());
    expect(result).toContain('ago');
  });
});

describe('formatDate', () => {
  it('returns a formatted date string', () => {
    const result = formatDate('2026-12-25T00:00:00Z');
    expect(result).toContain('Dec');
    expect(result).toContain('25');
    expect(result).toContain('2026');
  });
});
