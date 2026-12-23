import fs from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const cwd=process.env.LAYOUT_PATH||'.layout-source';
if(!process.env.LAYOUT_PATH){
 fs.mkdirSync(cwd,{recursive:true});
 for(const args of [['init','-q'],['fetch','--depth=1','https://github.com/abap-documents/abap-layout.git','b03e3aba797fc9f8088b480bd4adcd8f3c869ac9'],['checkout','-q','--detach','FETCH_HEAD']])run('git',args,{cwd,stdio:'inherit'});
 run('npm',['ci'],{cwd,stdio:'inherit'});
}
export const layout=path.resolve(cwd);
export const source=pathToFileURL(layout+'/layout.mjs').href;
