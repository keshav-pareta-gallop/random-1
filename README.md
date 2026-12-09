# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`. `lines` is an array of net amounts in integer cents and `rate` is a decimal fraction (0.2 = 20%). VAT on each line is rounded half-up to the cent, and the rounded lines are then summed. The result is in integer cents. A `TypeError` is thrown if `lines` is not an array of integers or `rate` is not a finite number.

```js
import { vatOnLines } from './src/vat.js';
vatOnLines([25, 25], 0.1); // 6 — each line's 2.5c rounds up to 3c
```

Run the tests with `npm test` (or `node --test`).
