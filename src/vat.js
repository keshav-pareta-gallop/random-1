/**
 * Compute VAT over a list of line amounts.
 *
 * Each line's VAT is rounded half-up (half away from zero for negative
 * lines) to a whole cent BEFORE summing; the total is never rounded.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (0.2 means 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array of integers or rate is not a finite number.
 * @example
 * vatOnLines([5, 5], 0.1); // 2 (each 0.5 rounds to 1)
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) {
    throw new TypeError('lines must be an array of integer cents');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate)) {
    throw new TypeError('rate must be a finite number');
  }
  let total = 0;
  for (const line of lines) {
    if (!Number.isInteger(line)) {
      throw new TypeError('each line must be an integer amount in cents');
    }
    // Normalise float noise (e.g. 0.49999999) before rounding.
    const v = Number((line * rate).toFixed(6));
    total += Math.sign(v) * Math.round(Math.abs(v));
  }
  return total + 0; // avoid returning -0
}
