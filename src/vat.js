/**
 * Calculate total VAT for a list of line amounts.
 *
 * Each line's VAT (line * rate) is rounded half-up to a whole cent
 * (half away from zero for negative lines), then the rounded values are summed.
 *
 * @param {number[]} lines - Line amounts in integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array, a line is not an integer, or rate is not finite.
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
  // toFixed(9) strips floating-point noise so exact half-cent cases round correctly.
  const abs = Math.floor(Number(Math.abs(value).toFixed(9)) + 0.5);
  return value < 0 ? -abs : abs;
}
