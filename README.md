# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`:

- `lines` is an array of integer amounts in cents.
- `rate` is a decimal rate (`0.2` means 20%).
- VAT is rounded half-up to the cent for each line. The rounded values are then added up, and the function returns the total in integer cents.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([25, 25], 0.1); // => 6 (each 2.5 cents rounds up to 3)
```

Run the tests with `node --test`.
