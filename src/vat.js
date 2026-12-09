/**
 * Compute total VAT, in integer cents, for a list of line amounts.
 *
 * VAT is calculated per line (line * rate), each line's VAT is rounded
 * half-up to a whole cent, and the rounded per-line values are then summed.
 * The raw total is never rounded as a whole, so vatOnLines([5, 5], 0.1) is 2
 * (0.5 -> 1 on each line), not 1.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction, e.g. 0.2 for 20%.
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
    const raw = line * rate;
    // Small epsilon guards against float error, e.g. a true x.5 stored as x.4999999.
    total += Math.floor(raw + 0.5 + 1e-9);
  }
  return total;
}
