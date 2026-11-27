# tslib breaks Expo's static web rendering

A blank Expo app (`npx create-expo-app@latest --template blank`, SDK 58.1.0) with Expo Router, `web.output: "static"`, and one page that imports a helper from `tslib`:

```js
import { __assign } from "tslib";
```

## Steps

```sh
npm install
npx expo export -p web
```

Expected: the page is exported.

Actual:

```
Metro error: Cannot destructure property '__extends' of 'n.default' as it is undefined.
Error: Failed to statically export route:
```

With `web.output: "single"` in `app.json` (no server rendering), the same export succeeds.

## Why

When Expo renders on the server, it resolves packages with the `node` condition. For an `import`, tslib's `exports` map then gives `tslib/modules/index.js`, an ES module (its folder is `"type": "module"`) that does `import tslib from '../tslib.js'`. In Node, a default import of CommonJS is `module.exports`, so this works:

```sh
node --input-type=module -e "import('tslib/modules/index.js').then(m => console.log(typeof m.__extends))"
# function
```

Metro's default import returns `exports.default` when `exports.__esModule` is set, and `tslib.js` sets it, so the default is `undefined` and the destructuring throws.
