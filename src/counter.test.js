import { describe, it, expect } from 'vitest';
import { countToTen } from './counter.js';

describe('countToTen', () => {
  it('should return an array with numbers from 1 to 10', () => {
    const result = countToTen();
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('should return an array of length 10', () => {
    const result = countToTen();
    expect(result).toHaveLength(10);
  });

  it('should start with 1', () => {
    const result = countToTen();
    expect(result[0]).toBe(1);
  });

  it('should end with 10', () => {
    const result = countToTen();
    expect(result[9]).toBe(10);
  });
});
