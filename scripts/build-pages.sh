#!/bin/sh
# Builds the GitHub Pages site: /before (stock @expo/ui) and /after (with expo/expo#55556).
set -e
REPO=expo-ui-web-sheet-ios-scroll-jump
rm -rf pages && mkdir pages && cp app.json app.json.bak
build() { # $1 = before|after
  node -e "const f='app.json',j=require('./'+f);j.expo.experiments={baseUrl:'/$REPO/$1'};require('fs').writeFileSync(f,JSON.stringify(j,null,2))"
  rm -rf dist && npx expo export -p web --clear >/dev/null && cp -R dist pages/$1
}
node scripts/after-scroll-lock.mjs --revert; build before
node scripts/after-scroll-lock.mjs; build after
node scripts/after-scroll-lock.mjs --revert
mv app.json.bak app.json
touch pages/.nojekyll
printf '<!doctype html><meta charset=utf-8><title>repro</title><ul><li><a href="before/">before (stock @expo/ui)</a><li><a href="after/">after (expo/expo#55556)</a></ul>\n' > pages/index.html
