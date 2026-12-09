# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`, which returns the total VAT in integer cents. `lines` is an array of line amounts in integer cents, and `rate` is a decimal fraction (`0.2` = 20%). VAT is worked out for each line and rounded half-up to the cent, and the rounded amounts are then summed. Credit lines (negative amounts) round half away from zero. It throws a `TypeError` if `lines` is not an array of integers and a `RangeError` if `rate` is not a finite number >= 0.

```js
import { vatOnLines } from './src/vat.js';
const vat = vatOnLines([5, 5, 1000], 0.1); // 1 + 1 + 100 = 102 cents
```

Run the tests with `node --test` (or `npm test`).
