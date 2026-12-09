# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`, where `lines` is an array of integer cents and `rate` is a decimal fraction (`0.2` = 20%). VAT is rounded half-up to the cent on each line, then the rounded lines are summed.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([105, 5, 5], 0.1); // 13 (11 + 1 + 1 cents)
```

Run the tests with `node --test`.
