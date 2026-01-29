import { formatDateToYYYYMMDD, parseLocalDate } from './date.util';

describe('Date Utils', () => {
  describe('formatDateToYYYYMMDD', () => {
    it('should format date correctly', () => {
      const date = new Date(2025, 0, 15); // January 15, 2025
      const formatted = formatDateToYYYYMMDD(date);
      expect(formatted).toBe('2025-01-15');
    });

    it('should pad single digit months and days with zeros', () => {
      const date = new Date(2025, 0, 5); // January 5, 2025
      const formatted = formatDateToYYYYMMDD(date);
      expect(formatted).toBe('2025-01-05');
    });

    it('should handle dates at end of year', () => {
      const date = new Date(2025, 11, 31); // December 31, 2025
      const formatted = formatDateToYYYYMMDD(date);
      expect(formatted).toBe('2025-12-31');
    });
  });

  describe('parseLocalDate', () => {
    it('should parse date string correctly', () => {
      const dateStr = '2025-01-15';
      const date = parseLocalDate(dateStr);
      expect(date.getFullYear()).toBe(2025);
      expect(date.getMonth()).toBe(0); // January is 0
      expect(date.getDate()).toBe(15);
    });

    it('should parse date with padded zeros', () => {
      const dateStr = '2025-01-05';
      const date = parseLocalDate(dateStr);
      expect(date.getDate()).toBe(5);
    });

    it('should handle different months correctly', () => {
      const dateStr = '2025-12-25';
      const date = parseLocalDate(dateStr);
      expect(date.getMonth()).toBe(11); // December is 11
      expect(date.getDate()).toBe(25);
    });
  });

  describe('date utils integration', () => {
    it('should format and parse dates correctly (round trip)', () => {
      const originalDate = new Date(2025, 5, 20); // June 20, 2025
      const formatted = formatDateToYYYYMMDD(originalDate);
      const parsed = parseLocalDate(formatted);
      
      expect(parsed.getFullYear()).toBe(originalDate.getFullYear());
      expect(parsed.getMonth()).toBe(originalDate.getMonth());
      expect(parsed.getDate()).toBe(originalDate.getDate());
    });
  });
});

