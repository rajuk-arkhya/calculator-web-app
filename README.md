# Calculator

A small, responsive calculator built with vanilla JavaScript and Vite. Enter two
numbers, choose **Add**, **Subtract**, **Multiply**, or **Divide**, then click
**Calculate** or press Enter.

## Requirements

- Node.js 24.x (recommended), 22.13+ (22.x), or 26+
- npm

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Tests and checks

```sh
npm test
npm run lint
npm run format:check
npm run build
```

- `npm test` runs the Vitest arithmetic and jsdom UI interaction tests once.
- `npm run test:watch` reruns tests while you edit.
- Arithmetic tests cover all four operations, decimals, negative results, zero
  dividends, division by zero, invalid operands, and overflow.
- UI tests exercise the real page markup, operation selection, result display,
  Enter submission, missing inputs, clearing stale results, and recovery from
  division by zero. These are DOM interaction tests, not browser end-to-end tests.
- `npm run format` applies Prettier formatting.

To serve the production build locally, run `npm run build` and then
`npm run preview`. Vite prints the preview URL (normally `http://localhost:4173`).
Deploy the generated `dist/` directory to any static web host.

## Behavior

- Both inputs accept negative numbers and decimals.
- Division by zero shows “Cannot divide by zero. Enter a non-zero second number.”
  instead of `Infinity` or `NaN`. Correct the second number and calculate again.
- Missing inputs, non-finite operands, and results outside JavaScript's finite
  number range show a message instead of an invalid result.
- Editing an input or the operation clears the previous result and message.
- Calculations use JavaScript floating-point numbers, not exact decimal arithmetic.
  For example, `0.1 + 0.2` produces `0.30000000000000004`. This is not a financial
  calculator.
- The app runs entirely in the browser and makes no external service requests.
