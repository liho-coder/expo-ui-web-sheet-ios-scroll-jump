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
