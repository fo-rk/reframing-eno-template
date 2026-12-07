// Resolve the exported author references against the same portable page collection.
export function authorCards(markup:string,route:string,pages:any[]){
 const resolve=(href:string,base=route)=>new URL(href,'https://template.invalid/'+base+'/').pathname;
 return [...markup.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(([,href,label])=>{
  const path=resolve(href),person=pages.find(page=>'/'+page.route+'/'===path),html=person?.main||'';
  const name=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]||label.replace(/<[^>]*>/g,'');
  const organisation=html.match(/<p><strong>Organisation:<\/strong>\s*([\s\S]*?)<\/p>/)?.[1]||'';
  const role=html.match(/<p><strong>Role:<\/strong>\s*([\s\S]*?)<\/p>/)?.[1]||'';
  const photo=html.match(/<img\b[^>]*src="([^"]+)"/)?.[1]||label.match(/<img\b[^>]*src="([^"]+)"/)?.[1];
  return {href:path,name,role,organisation,photo:photo?resolve(photo,person?.route||route):undefined};
 });
}
