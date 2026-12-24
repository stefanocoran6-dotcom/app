// node foto.mjs file.html uscita.png larghezza altezza [scala] [trasparente]
import {createRequire} from 'node:module'; const {chromium}=createRequire('/')('playwright');
const [f,o,w,h,s='2',t]=process.argv.slice(2); const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:+s});
await p.goto('file://'+f); await p.waitForTimeout(150); await p.screenshot({path:o,omitBackground:!!t}); await b.close();
