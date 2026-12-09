/**
 * Compute VAT over a list of line amounts.
 *
 * Each line's VAT is rounded half-up to a whole cent, then the rounded
 * values are summed. The total itself is not rounded again.
 *
 * @param {number[]} lines - Line amounts in integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents.
 * @throws {TypeError} If lines is not an array of integers or rate is not a finite number.
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) {
    throw new TypeError('lines must be an array');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate)) {
    throw new TypeError('rate must be a finite number');
  }

  let total = 0;
  for (const line of lines) {
    if (!Number.isInteger(line)) {
      throw new TypeError('each line must be an integer number of cents');
    }
    // Snap away float noise (e.g. 0.49999999999 -> 0.5) before rounding.
    const raw = Number((line * rate).toFixed(9));
    // Half-up rounding; negative values mirror it, so halves round away
    // from zero (e.g. -0.5 -> -1).
    const rounded = raw >= 0 ? Math.floor(raw + 0.5) : -Math.floor(-raw + 0.5);
    total += rounded;
  }
  return total;
}
