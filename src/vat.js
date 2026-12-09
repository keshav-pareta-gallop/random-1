/**
 * Compute total VAT for a list of line amounts.
 *
 * Each line's VAT (`line * rate`, in cents) is rounded half-up to a whole cent
 * (half away from zero for negative lines) BEFORE summing, so per-line rounding
 * is preserved: vatOnLines([5, 5], 0.1) === 2 (not 1).
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%).
 * @returns {number} Total VAT in integer cents (0 for an empty array).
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
      throw new TypeError(`line amount must be an integer (cents), got ${line}`);
    }
    total += roundHalfUp(line * rate);
  }
  return total;
}

// Half-up (half away from zero) with a small epsilon to absorb floating-point
// noise, so e.g. 1005 * 0.1 (=100.50000000000001) and 0.35 artifacts behave as exact halves.
function roundHalfUp(raw) {
  const EPS = 1e-9;
  const r = raw >= 0 ? Math.floor(raw + 0.5 + EPS) : -Math.floor(-raw + 0.5 + EPS);
  return r === 0 ? 0 : r; // normalize -0
}
