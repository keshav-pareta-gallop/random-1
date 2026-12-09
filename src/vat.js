/**
 * Compute total VAT over a list of line amounts.
 *
 * Each line's VAT (line * rate) is rounded half-up to a whole cent
 * (x.5 rounds up), then the rounded per-line amounts are summed.
 *
 * @param {number[]} lines - Non-negative integer amounts in cents.
 * @param {number} rate - VAT rate as a decimal fraction (0.2 means 20%).
 * @returns {number} Total VAT in integer cents (0 for an empty array).
 * @throws {TypeError} If lines is not an array, any line is not a
 *   non-negative integer, or rate is not a finite number >= 0.
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) {
    throw new TypeError('lines must be an array');
  }
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0) {
    throw new TypeError('rate must be a finite number >= 0');
  }
  let total = 0;
  for (const line of lines) {
    if (!Number.isInteger(line) || line < 0) {
      throw new TypeError('each line must be a non-negative integer (cents)');
    }
    // Snap to fixed precision to remove floating-point noise before tie-breaking.
    const raw = Math.round(line * rate * 1e6) / 1e6;
    total += Math.floor(raw + 0.5);
  }
  return total;
}
