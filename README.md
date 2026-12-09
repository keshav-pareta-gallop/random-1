# random-1
random-1
<!-- TEST -->

## VAT calculator

`vatOnLines(lines, rate)` in `src/vat.js` takes line amounts as integer cents and a VAT rate as a decimal fraction (e.g. `0.2` for 20%). VAT is rounded half-up to the cent on each line, and the rounded values are then summed. The result is in integer cents.

```js
import { vatOnLines } from './src/vat.js';

vatOnLines([5, 5, 1000], 0.1); // => 102  (1 + 1 + 100 cents)
```

Run the tests with `node --test`.
