# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`:

- `lines` is an array of integer amounts in cents.
- `rate` is the VAT rate as a decimal fraction (`0.2` means 20%).
- The VAT on each line is rounded half-up to the nearest cent. The rounded amounts are then added together, and the total is returned in integer cents.
- If `lines` is not an array of integers, or `rate` is not a finite number, it throws a `TypeError`.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([5, 5], 0.1); // => 2 (each 0.5¢ rounds up to 1¢)
```

Run the tests with `node --test` (or `npm test`).
