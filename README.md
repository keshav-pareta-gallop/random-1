# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`:

- `lines` is an array of integer amounts in cents.
- `rate` is a decimal fraction (`0.2` = 20%).
- VAT is rounded half-up to the cent on each line, then the rounded lines are summed.

```js
import { vatOnLines } from './src/vat.js';
vatOnLines([105, 1000], 0.1); // 111 (10.5 -> 11, 100 -> 100)
```

Run the tests with `node --test`.
