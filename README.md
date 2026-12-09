# random-1
random-1
<!-- TEST -->

## VAT calculator

`src/vat.js` exports `vatOnLines(lines, rate)`, where `lines` is an array of integer amounts in cents and `rate` is a decimal fraction (`0.2` = 20%). VAT is rounded half-up to the cent on each line, and the rounded line amounts are then summed. Invalid input throws a `TypeError`.

```js
import { vatOnLines } from './src/vat.js';
vatOnLines([5, 5, 1000], 0.1); // => 102 (0.5 + 0.5 + 100 cents, each rounded half-up)
```

Run the tests with `node --test` (or `npm test`).
