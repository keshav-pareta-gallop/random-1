/**
 * Round a cent value half-up (ties away from zero) to a whole cent.
 * Float noise is normalized first so e.g. 52.4999999999 becomes 52.5.
 * @param {number} raw
 * @returns {number}
 */
function roundHalfUp(raw) {
  const v = Number(raw.toFixed(9));
  const r = Math.sign(v) * Math.floor(Math.abs(v) + 0.5);
  return r === 0 ? 0 : r; // avoid -0
}

/**
 * Compute total VAT for a list of line amounts.
 * Each line's VAT is rounded half-up to the cent, then the rounded values are summed.
 * @param {number[]} lines - line amounts in integer cents
 * @param {number} rate - VAT rate as a decimal fraction (e.g. 0.2 for 20%)
 * @returns {number} total VAT in integer cents
 * @throws {TypeError} if lines is not an array of integers or rate is not a finite number
 */
export function vatOnLines(lines, rate) {
  if (!Array.isArray(lines)) throw new TypeError('lines must be an array');
  if (typeof rate !== 'number' || !Number.isFinite(rate)) {
    throw new TypeError('rate must be a finite number');
  }
  let total = 0;
  for (const line of lines) {
    if (!Number.isInteger(line)) throw new TypeError('each line must be an integer number of cents');
    total += roundHalfUp(line * rate);
  }
  return total;
}
