/**
 * Compute total VAT for a set of line amounts.
 *
 * VAT is computed per line, rounded half-up to a whole cent, and the
 * rounded per-line values are then summed.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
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
    // Trim float noise (e.g. 150 * 0.07 = 10.500000000000002) before rounding.
    const raw = Number((line * rate).toFixed(6));
    total += Math.floor(raw + 0.5);
  }
  return total;
}
