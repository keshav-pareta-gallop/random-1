# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` returns the total VAT, in integer cents, for a list of net line amounts. `lines` is an array of integer cents and `rate` is a decimal fraction (`0.2` means 20%). VAT is rounded half-up to the cent on each line, and the rounded amounts are then summed.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([5, 5], 0.1); // => 2 (each line's 0.5¢ rounds up to 1¢)
```

Run the tests with `node --test`.
