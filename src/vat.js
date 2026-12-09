/**
 * Compute total VAT for a list of line amounts.
 *
 * Rounding rule: VAT is computed per line and rounded half-up to a whole
 * cent (e.g. 0.5 -> 1), then the rounded per-line values are summed.
 * Lines are never summed before rounding.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT as an integer number of cents.
 * @throws {TypeError} If lines is not an array of integers or rate is not a finite number >= 0.
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) {
    throw new TypeError('lines must be an array of integer cents');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0) {
    throw new TypeError('rate must be a finite number >= 0');
  }
  let total = 0;
  for (const line of lines) {
    if (!Number.isInteger(line)) {
      throw new TypeError('each line must be an integer number of cents');
    }
    // Clear floating-point noise before rounding (e.g. 5 * 0.1 = 0.5000000000000001).
    const x = Number((line * rate).toPrecision(12));
    total += Math.floor(x + 0.5);
  }
  return total;
}
