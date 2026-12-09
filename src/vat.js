const EPSILON = 1e-9;

/**
 * Compute total VAT for a list of line amounts.
 * VAT is rounded half-up (away from zero on .5) to a whole cent per line,
 * then the rounded line amounts are summed.
 *
 * @param {number[]} lines - Line amounts in integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array or rate is not a finite number.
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
    const raw = line * rate;
    const sign = raw < 0 ? -1 : 1;
    total += sign * Math.floor(Math.abs(raw) + 0.5 + EPSILON);
  }
  return total;
}
