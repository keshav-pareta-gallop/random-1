/**
 * Compute total VAT for a set of line amounts.
 *
 * Each line's VAT (line * rate) is rounded half-up (half away from zero) to a
 * whole cent, then the rounded values are summed.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array of integers or rate is not finite.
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
      throw new TypeError('each line must be an integer number of cents');
    }
    // Normalise float noise (e.g. 15 * 0.7 = 10.499999999999998 -> 10.5).
    const x = Number((line * rate).toFixed(6));
    total += Math.sign(x) * Math.floor(Math.abs(x) + 0.5);
  }
  return total + 0; // avoid -0
}
