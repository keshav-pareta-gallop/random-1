const SCALE = 1e6;
const HALF = SCALE / 2;

/**
 * Compute total VAT in cents over a set of line amounts.
 *
 * VAT is computed per line and rounded half-up (half away from zero for
 * negative/credit lines) to a whole cent, then the rounded amounts are summed.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If `lines` is not an array or contains a non-integer.
 * @throws {RangeError} If `rate` is not a finite number >= 0.
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) {
    throw new TypeError('lines must be an array of integer cents');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0) {
    throw new RangeError('rate must be a finite number >= 0');
  }
  for (const c of lines) {
    if (!Number.isInteger(c)) {
      throw new TypeError('each line must be an integer number of cents');
    }
  }
  const r = Math.round(rate * SCALE);
  let total = 0;
  for (const c of lines) {
    total += c >= 0
      ? Math.floor((c * r + HALF) / SCALE)
      : -Math.floor((-c * r + HALF) / SCALE);
  }
  return total;
}
