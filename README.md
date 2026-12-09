# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` takes line amounts in integer cents and a decimal VAT rate (e.g. `0.2` for 20%). It rounds each line's VAT half-up to the cent first, then sums the rounded values into a total in integer cents.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([5, 5], 0.1); // => 2 (each 0.5-cent line rounds up to 1)
```

Run the tests with `node --test`.
