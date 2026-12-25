import {createRequire} from 'node:module';import {fermo} from './torchio.mjs';import {terra,fresco,gesso} from '../../../../sito/mano.js';
const {chromium}=createRequire('/')('playwright'),b=await chromium.launch(),p=await b.newPage({viewport:{width:1240,height:520}});
const S=(giu,a)=>`<svg viewBox="0 -30 400 460" width="400" style="display:block">${terra(200,412,170,11)}${fresco(fermo(giu,a))}</svg>`;
await p.setContent(`<body style="margin:0;display:flex;gap:10px;background:#d6c6ff">${S(0,18)}${S(26,70)}${S(48,-25)}`);await p.screenshot({path:'../torchio.png'});await b.close();
