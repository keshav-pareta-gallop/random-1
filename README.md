# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` computes VAT for a list of line amounts given in integer cents, with `rate` as a decimal fraction (`0.2` = 20%). Each line's VAT is rounded half-up to a whole cent before the lines are summed, and the result is also in integer cents.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([5, 5], 0.1); // => 2 (each 0.5¢ rounds up to 1¢)
```

Run the tests with `node --test`.
