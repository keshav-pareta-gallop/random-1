/**
 * Compute VAT over a list of line amounts.
 *
 * Each line's VAT is rounded half-up to a whole cent individually,
 * then the rounded values are summed (the total is never re-rounded).
 *
 * @param {number[]} lines - Line amounts in integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array, a line is not an integer,
 *   or rate is not a finite number.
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
    // Neutralise floating-point noise (e.g. 105 * 0.1 = 10.500000000000002).
    const raw = Number((line * rate).toFixed(6));
    total += Math.floor(raw + 0.5);
  }
  return total;
}
