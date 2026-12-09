# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` takes line amounts in integer cents and a decimal VAT rate (`0.2` = 20%) and returns the total VAT in cents. The VAT on each line is rounded half-up to the whole cent before the lines are summed.

```js
import { vatOnLines } from './src/vat.js';
const vat = vatOnLines([5, 5, 1000], 0.1); // 1 + 1 + 100 = 102 cents
```

Run the tests with `node --test` (or `npm test`).
