// SPDX-License-Identifier: MIT
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {setTimeout:delay}=require('node:timers/promises');
const owner='jeffery60201-sys';
const projects=['hovlem-agent-os','hovlem-trade-skills','hovlem-plush-lab'];
async function verify(path){
  const url='https://'+owner+'.github.io'+path;
  for(let n=0;n<3;n++){
    try{
      const response=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:'error'});
      if(!response.ok)throw Error('HTTP '+response.status);
      const page=await response.text();
      assert.ok(/<title[^>]*>[^<]+<\/title>/i.test(page),'Missing title');
      assert.ok(/<body\b/i.test(page),'Missing page body');
      console.log('OK '+path);
      return;
    }catch(error){
      if(n===2)throw Error(path+' failed. '+error.message);
      await delay(1500*(n+1));
    }
  }
}
async function run(){
  const md=fs.readFileSync('README.md','utf8');
  const paths=new Set();
  for(const match of md.matchAll(/\]\((https:\/\/jeffery60201-sys\.github\.io\/[^)\s]+)\)/g)){
    const path=new URL(match[1]).pathname;
    assert.ok(projects.includes(path.split('/')[1])&&/^\/[a-z0-9/-]+\/$/.test(path),'Unexpected demo path');
    paths.add(path);
  }
  for(const repo of projects){
    assert.ok([...paths].some(path=>path.startsWith('/'+repo+'/')),'Missing demo for '+repo);
    assert.ok(md.includes('https://github.com/'+owner+'/'+repo+'/actions/workflows/public-health.yml/badge.svg?branch=main'),'Missing health badge for '+repo);
  }
  assert.ok(paths.has('/hovlem-agent-os/visit/'));
  const all=[...paths],bad=[];
  for(let i=0;i<all.length;i+=4){
    const results=await Promise.allSettled(all.slice(i,i+4).map(verify));
    for(const r of results)if(r.status==='rejected')bad.push(r.reason.message);
  }
  if(bad.length)throw Error(bad.join('\n'));
  console.log('Passed '+paths.size+' distinct public demo paths. Query and hash variants share the page check.');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
