// Run: node tests/loops-contact-fields.mjs
// Checks that Loops contact fields accumulate (never overwrite history),
// first-touch fields are set once, guests/sponsors aren't tagged as dads,
// and a rejected custom property never costs us the contact. No network.
import assert from 'node:assert';
import { build } from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const out = join(mkdtempSync(join(tmpdir(), 'loops-')), 'loops.mjs');
await build({ entryPoints: [new URL('../src/lib/loops.ts', import.meta.url).pathname], bundle: true, format: 'esm', platform: 'neutral', outfile: out, logLevel: 'error' });
const L = await import(out);
const db = {};
let rejectCustom = false;
globalThis.fetch=async(url,init={})=>{

  if(url.includes('/contacts/find')){const e=decodeURIComponent(url.split('email=')[1]);return new Response(JSON.stringify(db[e]?[db[e]]:[]),{status:200});}
  const b=JSON.parse(init.body);
  if(rejectCustom && 'lastSource' in b) return new Response('bad prop',{status:400});
  db[b.email]={...(db[b.email]||{}),...b}; return new Response('{"success":true}',{status:200});
};
const env={LOOPS_API_KEY:'x'};
await L.sendLoopsEvent(env,{email:'a@x.com',magnet:'free-guide',source:'/guide'});
let c=db['a@x.com']; assert.equal(c.gotFreeGuide,true); assert.equal(c.firstSource,'/guide'); assert.equal(c.contactType,'dad'); assert.equal(c.userGroup,'Lead – Free Guide');
await L.sendLoopsPurchaseEvent(env,{email:'a@x.com',product:'prep-kit'});
c=db['a@x.com']; assert.equal(c.boughtPrepKit,true); assert.equal(c.gotFreeGuide,true); assert.equal(c.isCustomer,true); assert.equal(c.firstSource,'/guide'); assert.equal(c.lastSource,'stripe'); assert.ok(c.firstPurchaseDate);
const fpd=c.firstPurchaseDate;
await L.sendLoopsEvent(env,{email:'a@x.com',magnet:'hospital-bag-checklist',source:'/bag'});
c=db['a@x.com']; assert.equal(c.userGroup,'Customer – Prep Kit'); assert.equal(c.gotHospitalBag,true);
await L.sendLoopsPurchaseEvent(env,{email:'a@x.com',product:'game-plan-call'}); assert.equal(db['a@x.com'].firstPurchaseDate,fpd);
await L.sendLoopsEvent(env,{email:'g@x.com',magnet:'guest-inquiry',source:'/partners'});
c=db['g@x.com']; assert.equal(c.contactType,'guest'); assert.equal(c.userGroup,'Inquiry – Podcast Guest'); assert.equal(c.eventName,'podcast-guest-inquiry');
await L.sendLoopsEvent(env,{email:'g@x.com',magnet:'free-guide',source:'/guide'}); assert.equal(db['g@x.com'].contactType,'guest');
await L.sendLoopsPurchaseEvent(env,{email:'m@x.com',product:'spit-up-society',dueDate:'2027-03-01'}); c=db['m@x.com']; assert.equal(c.isMember,true); assert.equal(c.isCustomer,undefined); assert.equal(c.dueDate,'2027-03-01');
rejectCustom=true; const r=await L.sendLoopsEvent(env,{email:'r@x.com',magnet:'newsletter',source:'footer'}); assert.ok(r); assert.equal(db['r@x.com'].eventName,'lead-newsletter');
console.log("PASS: Loops contact fields accumulate, first-touch set once, guests stay guests, fallback keeps the contact.");
