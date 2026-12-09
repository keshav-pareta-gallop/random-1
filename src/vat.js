/**
 * Compute VAT on a list of line amounts.
 *
 * Each line's VAT (line * rate) is rounded half-up to a whole cent
 * individually, then the rounded values are summed.
 *
 * @param {number[]} lines - Line amounts in integer cents.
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
      throw new TypeError('each line must be an integer number of cents');
    }
    total += roundHalfUp(line * rate);
  }
  return total;
}

function roundHalfUp(value) {
  // Strip floating-point noise (e.g. 2.4999999999) before rounding half-up.
  const cleaned = Math.round(value * 1e6) / 1e6;
  return Math.floor(cleaned + 0.5);
}
