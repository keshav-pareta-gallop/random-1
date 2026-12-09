# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`. Amounts are integer cents and `rate` is a decimal fraction (for example `0.1` for 10%). VAT is rounded half-up to the cent on each line, and the rounded amounts are then summed.

```js
import { vatOnLines } from './src/vat.js';
console.log(vatOnLines([5, 5, 1000], 0.1)); // 102 (1 + 1 + 100 cents)
```

Run the tests with `node --test`.
