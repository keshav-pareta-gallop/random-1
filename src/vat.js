/**
 * Compute VAT over a list of line amounts.
 *
 * Each line's VAT (line * rate) is rounded half-up to a whole cent FIRST,
 * then the rounded per-line values are summed (never sum-then-round).
 *
 * @param {number[]} lines - Line amounts in cents (non-negative safe integers).
 * @param {number} rate - VAT rate as a decimal fraction, e.g. 0.2 for 20%.
 * @returns {number} Total VAT in cents (integer). Empty array returns 0.
 * @throws {TypeError} If lines is not an array, any line is not a non-negative
 *   safe integer, or rate is not a finite number >= 0.
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) {
    throw new TypeError('lines must be an array of integer cent amounts');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0) {
    throw new TypeError('rate must be a finite number >= 0');
  }
  let total = 0;
  for (const line of lines) {
    if (!Number.isSafeInteger(line) || line < 0) {
      throw new TypeError('each line must be a non-negative safe integer (cents)');
    }
    // toFixed(9) strips float noise (e.g. 14.999999999 -> 15) before half-up rounding.
    total += Math.floor(Number((line * rate).toFixed(9)) + 0.5);
  }
  return total;
}
