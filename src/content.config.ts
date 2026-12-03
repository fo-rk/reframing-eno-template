import {defineCollection} from 'astro:content';
import {file} from 'astro/loaders';
export const collections={pages:defineCollection({loader:file('src/data/pages.json')})};
