# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` returns the total VAT, in integer cents, for a list of line amounts. Each line is an integer number of cents and `rate` is a decimal fraction (`0.2` means 20%). Each line's VAT is rounded half-up to the cent first, and then the rounded amounts are summed. Bad input (lines that aren't an array of integers, or a rate that isn't a finite number) throws a `TypeError`.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([1000, 2500, 5], 0.1); // => 351 (100 + 250 + 1, the 0.5¢ rounds up)
```

Run the tests with `node --test`.
