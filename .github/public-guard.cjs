// SPDX-License-Identifier: MIT
// Read Git's index, never the developer's unstaged files.
'use strict';
const {execFileSync,spawnSync}=require('node:child_process');
const approved=new Map([]);
const guardedExt=/\.(?:csv|tsv|json[l5]?|ndjson|xml|log|txt|eml|msg|mbox|pdf|docx?|docm|rtf|pptx?|xls[xmb]?|ods|numbers|parquet|sqlite\d*|db|bak|dump|sql\.gz|zip|tar|rar|7z|gz|bz2|xz|tgz|jar|whl|exe|bin|dmg|apk|png|jpe?g|gif|tiff?|webp|heic|psd|dxf|mp[34]|mov|wav|flac|m4a|webm|ogg|aac|onnx|gguf|safetensors|pkl|pt|pth)(?:[-.](?:wal|shm|journal|bak))?$/i;
const privateSegment=/(?:^|[_. -])(?:private|commercial|confidential|proprietary|internal[-_]only|real[-_](?:data|orders?|quotes?|clients?|suppliers?)|customer[-_](?:lists?|records?|data)|supplier[-_](?:lists?|prices?|quotes?)|crm[-_]exports?|secrets?|credentials?|exports?|backups?|customer[-_]contacts?|prod[-_]data)(?:$|[_. -])|商業版|商用私有|機密|內部限定|客戶名單|真實報價|供應商底價|私有版/i;
const keyPath=/^(?:\.env(?:[.-].*)?|\.npmrc|\.pypirc|\.netrc|id_(?:rsa|ed25519|ecdsa)|.*\.(?:pem|key|pfx|p12|kdbx|jks)|service[-_]account.*\.json|\.aws|\.ssh|\.gnupg|\.docker|\.kube|\.git-credentials)$/i;
const signatures=[
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{20,}|[sr]k_live_[A-Za-z0-9]{16,}|xox[baprs]-[\w-]{12,}|(?:AKIA|ASIA)[A-Z0-9]{16}|AIza[\w-]{35})\b/,
  /(?:api[_-]?key|access[_-]?token|client[_-]?secret|password|passwd|auth[_-]?token|api[_-]?secret|private[_-]?key)["']?\s*[:=]\s*["']?[a-z0-9+/_=-]{16,}/i,
  /(?:postgres(?:ql)?|mongodb(?:\+srv)?|mysql|redis):\/\/[^\s/@:]+:[^\s/@]+@/i,
  /authorization\s*[:=]\s*["']?bearer\s+[\w.-]{16,}/i
];
function inspect(name,mode,oid,read){
  const clean=name.normalize('NFKC').replace(/\\/g,'/');
  const parts=clean.split('/');
  if(!/^100(?:644|755)$/.test(mode))return 'link or submodule';
  if(parts.some(p=>keyPath.test(p)||privateSegment.test(p))||/[\0-\x1f\u202a-\u202e\u2066-\u2069]/.test(clean))return 'private path';
  if(guardedExt.test(clean)){
    if(!approved.has(name)||approved.get(name)!==oid)return 'unreviewed data or media';
    if(/\.(?:png|jpe?g|pdf)$/i.test(clean))return '';
  }
  const b=read();
  if(b.length>4*1024*1024||b.includes(0))return 'unknown binary or large file';
  const text=new TextDecoder('utf-8',{fatal:true}).decode(b);
  if(/^version https:\/\/git-lfs\.github\.com\/spec\//.test(text))return 'LFS pointer';
  if(signatures.some(rule=>rule.test(text)))return 'possible credential';
  return '';
}
function git(...args){
  return execFileSync('git',args,{maxBuffer:16*1024*1024,stdio:['ignore','pipe','pipe']});
}
function scan(all){
  const split=b=>new TextDecoder('utf-8',{fatal:true}).decode(b).split('\0').filter(Boolean);
  const pending=all?null:new Set(split(git('diff','--cached','--no-renames','--name-only','--diff-filter=ACMRT','-z','--')));
  const problems=new Map();
  let count=0;
  for(const row of split(git('ls-files','--stage','-z'))){
    const at=row.indexOf('\t'),name=row.slice(at+1);
    if(pending&&!pending.has(name))continue;
    const [mode,oid,stage]=row.slice(0,at).split(' ');
    if(stage!=='0')throw Error('Unmerged index');
    count++;
    const issue=inspect(name,mode,oid,()=>git('cat-file','blob',oid));
    if(issue){
      problems.set(issue,(problems.get(issue)||0)+1);
      if(!process.env.CI)console.error(issue,JSON.stringify(name));
    }
  }
  if(problems.size){
    console.error('Public release blocked. Check staged files locally.',Object.fromEntries(problems));
    return 1;
  }
  console.log('Public guard passed for '+count+' indexed files.');
  if(!all&&count){
    const result=spawnSync('gitleaks',['git','--staged','--redact=100','--no-banner','.'],{stdio:'ignore'});
    if(result.error?.code==='ENOENT')console.log('Local patterns only. Install Gitleaks for the extra staged scan.');
    else if(result.status!==0){console.error('Gitleaks flagged a staged change or failed. Review locally.');return 1;}
  }
  return 0;
}
if(require.main===module){
  try{process.exitCode=scan(process.argv.includes('--all'));}
  catch{console.error('Could not safely inspect the index. Review encoding, size and Git state.');process.exitCode=1;}
}
module.exports={inspect};
