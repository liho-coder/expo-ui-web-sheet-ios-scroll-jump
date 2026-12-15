# @expo/ui web BottomSheet: iOS Safari page jump

Minimal repro for the web `BottomSheet` body scroll lock (`@expo/ui` 59.0.1, SDK 59).

```sh
npm install
npx expo start --web   # or: npx expo export -p web && npx serve dist
```

1. Open it in iOS Safari (real device). The page scrolls at document level, like most websites.
2. Scroll down to row 31 and tap **Open sheet**.
3. Tap the text field in the sheet.

On open, the sheet sets `body { position: fixed; top: -<scrollY>px }`. When the keyboard opens, iOS Safari scrolls the visual viewport and the page behind the sheet jumps. Expected: the page behind stays where it was.

## Hosted repro

- Before (stock `@expo/ui` 59.0.1): https://liho-coder.github.io/expo-ui-web-sheet-ios-scroll-jump/before/
- After (with the change from expo/expo#55556): https://liho-coder.github.io/expo-ui-web-sheet-ios-scroll-jump/after/

Open both on an iPhone in Safari, scroll down, tap the button to open the sheet, then tap the text field.
Rebuild with `./scripts/build-pages.sh` (output in `pages/`, published to the `gh-pages` branch).
