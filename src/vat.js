/**
 * Compute total VAT for a list of line amounts.
 *
 * Each line's VAT (line * rate) is rounded half-up (away from zero) to a
 * whole cent, then the rounded per-line amounts are summed.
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
  // Normalise binary floating-point noise so an exact .5 is never seen as .4999…
  const normalised = Number(value.toFixed(9));
  const rounded = Math.floor(Math.abs(normalised) + 0.5);
  return normalised < 0 ? -rounded : rounded;
}
