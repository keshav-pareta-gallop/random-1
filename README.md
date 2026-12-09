# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` from `src/vat.js` takes line amounts as integer cents and a rate as a decimal fraction (`0.2` = 20%). It rounds each line's VAT half-up to the nearest cent, then returns the summed VAT in cents.

```js
import { vatOnLines } from './src/vat.js';
vatOnLines([15, 25, 105], 0.1); // 16 (1.5→2, 2.5→3, 10.5→11)
```

Run the tests with `node --test` (or `npm test`).
