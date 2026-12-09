/**
 * Compute total VAT for a list of line amounts.
 *
 * Each line's VAT is rounded half-up to a whole cent (negative amounts round
 * half away from zero, so refunds mirror charges) BEFORE summing; the total
 * itself is never rounded.
 *
 * @param {number[]} lines - Line amounts as integer cents.
 * @param {number} rate - VAT rate as a decimal fraction (0.2 means 20%).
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
    total += roundHalfUp(line * rate);
  }
  return total;
}

function roundHalfUp(raw) {
  // Strip floating-point noise (e.g. 15 * 0.1 = 1.5000000000000002).
  const x = Number(raw.toFixed(9));
  const r = x >= 0 ? Math.floor(x + 0.5) : -Math.floor(-x + 0.5);
  return r === 0 ? 0 : r; // avoid -0
}
