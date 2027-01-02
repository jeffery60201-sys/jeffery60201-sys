// SPDX-License-Identifier: MIT
'use strict';
const a=require('node:assert/strict');
const {inspect}=require('./public-guard.cjs');
const sample=(name,text='test',mode='100644')=>inspect(name,mode,'0'.repeat(40),()=>Buffer.from(text));
for(const name of ['Private/app.js','commercial-prod/source.ts','data/客戶名單.md','.ENV.production',
  'db/backup.db-wal','images/demo.JPG','mail.eml','keys/server.pem','factory.xlsx','visit/final-set.json',
  'supplier-prices.py','prod_data/source.md','a/.npmrc','main.js\nlog']){
  a.ok(sample(name));
}
for(const s of ['gh'+'p_'+'A'.repeat(36),'sk-'+'proj-'+'a'.repeat(32),
  'pass'+'word='+'a'.repeat(18),'-----BEGIN '+'RSA PRIVATE KEY-----',
  'auth'+'orization: Bearer '+'a'.repeat(30),Buffer.from([0,1,2])]){
  a.ok(sample('notes.md',s));
}
a.ok(sample('file.js','x','120000'));
a.equal(sample('quote-lab/core.js','const key = process.env.API_KEY;'),'');
a.equal(sample('README.md','Use fictional records only.'),'');
console.log('Public guard controls passed.');
