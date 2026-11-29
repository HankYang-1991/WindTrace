// Test/inspection adapter only. The browser app uses the real OPFS implementation.
// Maps FileSystemSyncAccessHandle operations to Node filesystem calls, leaving Relate WASM unchanged.
import fs from 'node:fs';import path from 'node:path';
export function installOPFS(root){
 class DedicatedWorkerGlobalScope {} globalThis.DedicatedWorkerGlobalScope=DedicatedWorkerGlobalScope;globalThis.self=new DedicatedWorkerGlobalScope();self.performance=globalThis.performance;
 const locks=new Set();
 function fileHandle(file){return {kind:'file',name:path.basename(file),async getFile(){return new Blob([fs.readFileSync(file)]);},async createSyncAccessHandle(){if(locks.has(file)){const e=new Error('locked');e.name='NoModificationAllowedError';throw e;}locks.add(file);const fd=fs.openSync(file,fs.existsSync(file)?'r+':'w+');return {getSize:()=>fs.fstatSync(fd).size,truncate:n=>fs.ftruncateSync(fd,n),flush:()=>fs.fsyncSync(fd),close:()=>{fs.closeSync(fd);locks.delete(file);},read:(bytes,{at=0}={})=>fs.readSync(fd,bytes,0,bytes.length,at),write:(bytes,{at=0}={})=>fs.writeSync(fd,bytes,0,bytes.length,at)};}};}
 function directory(dir){return {kind:'directory',name:path.basename(dir),async getDirectoryHandle(name,{create=false}={}){const p=path.join(dir,name);if(create)fs.mkdirSync(p,{recursive:true});if(!fs.existsSync(p))throw new Error('Directory not found');return directory(p);},async getFileHandle(name,{create=false}={}){const p=path.join(dir,name);if(create&&!fs.existsSync(p))fs.writeFileSync(p,'');if(!fs.existsSync(p))throw new Error('File not found');return fileHandle(p);},async *entries(){for(const item of fs.readdirSync(dir,{withFileTypes:true}))yield [item.name,item.isDirectory()?directory(path.join(dir,item.name)):fileHandle(path.join(dir,item.name))];}};}
 fs.mkdirSync(root,{recursive:true});Object.defineProperty(globalThis,'navigator',{value:{storage:{getDirectory:async()=>directory(root)}},configurable:true});return self;
}
