import {defineConfig} from 'astro/config';
import {resolve} from 'node:path';
export default defineConfig({output:'static',...(process.env.ENO_PUBLIC_DIR?{publicDir:process.env.ENO_PUBLIC_DIR}:{}),vite:{resolve:{alias:{'eno:site':resolve(process.env.ENO_DATA_DIR||'src/data','site.json')}}}});
