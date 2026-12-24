import { it, expect, describe } from 'vitest';
import { formatMoney } from './money';

describe('formatMoney', () => {
    it('formats 199900 paise as ₹1,999', () => {
        expect(formatMoney(199900)).toBe('₹1,999');
    });

    it('formats 200000 paise as ₹2,000', () => {
        expect(formatMoney(200000)).toBe('₹2,000');
    });

    it('formats 10000 paise as ₹100', () => {
        expect(formatMoney(10000)).toBe('₹100');
    });

    it('handles zero', () => {
        expect(formatMoney(0)).toBe('₹0');
    });
});