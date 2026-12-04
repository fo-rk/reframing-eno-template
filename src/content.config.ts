import {defineCollection} from 'astro:content';
import {file} from 'astro/loaders';
export const collections={pages:defineCollection({loader:file((process.env.ENO_DATA_DIR||'./src/data')+'/pages.json')})};
