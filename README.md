# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` returns the total VAT in integer cents. Line amounts are integer cents and `rate` is a decimal fraction (`0.2` = 20%); each line's VAT is rounded half-up to the cent before the lines are summed.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([5, 5, 1000], 0.1); // 1 + 1 + 100 = 102 cents
```

Run the tests with `node --test` (or `npm test`).
