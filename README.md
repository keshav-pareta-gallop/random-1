# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`, where `lines` is an array of integer amounts in cents and `rate` is a decimal fraction (`0.2` = 20%). The VAT on each line is rounded half-up to the cent, and then the rounded lines are added together. The result is an integer number of cents. Run the tests with `node --test`.

```js
import { vatOnLines } from './src/vat.js';
console.log(vatOnLines([5, 5, 1000], 0.1)); // 102 (0.5→1, 0.5→1, 100)
```
