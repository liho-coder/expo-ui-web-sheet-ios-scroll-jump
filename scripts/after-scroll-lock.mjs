// Applies the scroll-lock change from expo/expo#55556 to the installed @expo/ui build.
// Usage: node scripts/after-scroll-lock.mjs [--revert]
import { readFileSync, writeFileSync, existsSync, copyFileSync } from 'node:fs';
const f = 'node_modules/@expo/ui/build/web/BottomSheetDialog.js';
const bak = f + '.orig';
if (process.argv.includes('--revert')) { if (existsSync(bak)) copyFileSync(bak, f); process.exit(0); }
if (!existsSync(bak)) copyFileSync(f, bak);
let s = readFileSync(bak, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); s = s.replace(a, b); };
rep(`    const scrollY = window.scrollY;
    bodyScrollLock = {
        count: 1,
        overflow: document.body.style.overflow,
        position: document.body.style.position,
        top: document.body.style.top,
        width: document.body.style.width,
        scrollY
    };
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = \`-\${scrollY}px\`;
    document.body.style.width = '100%';`, `    bodyScrollLock = {
        count: 1,
        overflow: document.body.style.overflow
    };
    document.body.style.overflow = 'hidden';`);
rep(`    const { overflow, position, top, width, scrollY } = bodyScrollLock;
    bodyScrollLock = null;
    document.body.style.overflow = overflow;
    document.body.style.position = position;
    document.body.style.top = top;
    document.body.style.width = width;
    if (scrollY) {
        window.scrollTo(0, scrollY);
    }`, `    const { overflow } = bodyScrollLock;
    bodyScrollLock = null;
    document.body.style.overflow = overflow;`);
writeFileSync(f, s);
