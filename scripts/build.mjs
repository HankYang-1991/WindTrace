import {mkdir,cp} from 'node:fs/promises';
const project=new URL('../',import.meta.url);
await mkdir(new URL('dist/',project),{recursive:true});
await cp(new URL('src/',project),new URL('dist/',project),{recursive:true});
await cp(new URL('vendor/package/',project),new URL('dist/relate/',project),{recursive:true});
console.log('Built WindTrace with vendored Relate 1.4.0');
