# Test with the Plain backend

[Documentation index](README.md)

## Verify application behavior

Use `docs/guides/testing.md` in the installed Core package for application fixtures. The
[export table](exports.md) lists this adapter’s Playwright and mounted DOM entries.

## Run the backend's native tests

From this checkout with Node.js 24:

```sh
npm ci
npm run test:dom
npx playwright install chromium
npm run test:browser
```

Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an installed Chromium. Reports go to `var/playwright/`.

Check the browser-native select and checkbox paths. The native suite includes Plain’s
automated accessibility checks.
