# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`, where `lines` are integer cents and `rate` is a decimal fraction (`0.2` = 20%). VAT is rounded half-up to the cent on each line, and the rounded lines are then summed.

```js
import { vatOnLines } from './src/vat.js';
vatOnLines([5, 5], 0.1); // 2 — each 0.5¢ line rounds up to 1¢
```

Run the tests with `node --test`.
