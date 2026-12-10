# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`. `lines` is an array of integer amounts in cents, and `rate` is the VAT rate as a decimal fraction (`0.2` = 20%). The VAT on each line is rounded half-up to the cent, and the rounded amounts are then added together. The result is the total VAT in cents.

```js
import { vatOnLines } from './src/vat.js';
vatOnLines([5, 5], 0.1); // 2 (each 0.5-cent line rounds up to 1)
```

Run the tests with `node --test` (or `npm test`).
