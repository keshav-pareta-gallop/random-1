/**
 * Compute total VAT for a list of net line amounts.
 *
 * VAT is computed per line, rounded half-up to the whole cent (symmetric:
 * halves round away from zero for negative lines), and the rounded values
 * are then summed. The total itself is never rounded.
 *
 * @param {number[]} lines - Net line amounts as integer cents.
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
    total += roundHalfUp(line * rate);
  }
  return total;
}

function roundHalfUp(value) {
  // Strip floating-point noise so values like 0.49999999999 or 0.5000000001 at
  // the half-cent boundary don't flip the rounding direction.
  const cleaned = Math.round(value * 1e6) / 1e6;
  const rounded = Math.sign(cleaned) * Math.floor(Math.abs(cleaned) + 0.5);
  return rounded === 0 ? 0 : rounded; // normalize -0 to 0
}
