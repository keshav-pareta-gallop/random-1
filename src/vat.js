/**
 * Compute total VAT for a list of line amounts.
 *
 * VAT is rounded half-up to the whole cent on each line individually,
 * and the rounded per-line amounts are then summed.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (0.2 means 20%).
 * @returns {number} Total VAT in integer cents (0 for an empty array).
 */
export function vatOnLines(lines, rate) {
  let total = 0;
  for (const line of lines) {
    const raw = Number((line * rate).toFixed(9)); // strip floating-point noise
    total += Math.floor(raw + 0.5); // half-up to the cent
  }
  return total;
}
