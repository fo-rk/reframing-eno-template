(() => {
 const tile=document.querySelector('.title-tile'),heading=tile?.querySelector('h1'),svg=tile?.querySelector('.hands');
 if(!heading||!svg)return;
 let height=320,travel=1;
 function position(){const p=Math.min(1,Math.max(0,scrollY/travel)),movement=p*p*(3-2*p),open=.45+movement*.55;
 svg.setAttribute('viewBox',`0 0 600 ${height}`);
 svg.querySelector('[data-left-hand]').setAttribute('transform',`translate(${300-263.5-open*240} ${height/2-188-open*height*.45}) scale(.55)`);
 svg.querySelector('[data-right-hand]').setAttribute('transform',`translate(${300-18+open*240} ${height/2-155+open*height*.45}) scale(.533)`);}
 function fit(){const width=heading.clientWidth;if(!width)return;
 for(const line of heading.children){line.style.fontSize='100px';const measured=line.getBoundingClientRect().width;line.style.fontSize=`${100*width/measured}px`;}
 height=heading.getBoundingClientRect().height/width*600;travel=Math.max(1,tile.getBoundingClientRect().top+scrollY+tile.offsetHeight);position();}
 document.fonts.ready.then(fit);new ResizeObserver(fit).observe(tile);addEventListener('scroll',position,{passive:true});fit();
})();
