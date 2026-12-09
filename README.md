# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`. `lines` is an array of integer cents and `rate` is a decimal fraction, such as `0.2` for 20%. The function works out the VAT on each line, rounds it half-up to the nearest cent, and then adds up the rounded amounts. It returns the total VAT in integer cents.

```js
import { vatOnLines } from './src/vat.js';

// two lines of 0.25 at 10% VAT: 2.5c each -> 3c each
console.log(vatOnLines([25, 25], 0.1)); // 6
```

Run the tests with `node --test`.
