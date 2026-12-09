/**
 * Round half-up to a whole number (halves round away from zero for negatives).
 * A small epsilon absorbs float error so exact halves (e.g. 2.4999999999999996)
 * are not rounded down.
 * @param {number} x
 * @returns {number}
 */
const roundHalfUp = (x) => Math.sign(x) * Math.floor(Math.abs(x) + 0.5 + 1e-9);

/**
 * Compute VAT on a list of net line amounts.
 * Each line's VAT is rounded half-up to the cent first, then the rounded
 * per-line values are summed (the total is never rounded on its own).
 *
 * @param {number[]} lines - Net line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (0.2 = 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array of integers or rate is not a finite number.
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
      throw new TypeError(`line amount must be an integer number of cents, got ${line}`);
    }
    total += roundHalfUp(line * rate) + 0; // + 0 normalizes -0
  }
  return total;
}
