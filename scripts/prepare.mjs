// Make a downloaded site folder self-contained for a fresh local build.
import {cp,mkdir,access} from 'node:fs/promises';
for(const name of ['assets','images','fonts']){try{await access('../'+name);}catch{continue;}await mkdir('public/'+name,{recursive:true});await cp('../'+name,'public/'+name,{recursive:true});}
