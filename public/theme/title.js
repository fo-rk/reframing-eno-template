(() => {
 const tile=document.querySelector('.title-tile'),heading=tile?.querySelector('.site-title'),svg=tile?.querySelector('.hands');
 const left=svg?.querySelector('[data-left-hand]'),right=svg?.querySelector('[data-right-hand]');
 if(!heading||!svg||!left||!right)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),interval=15000,duration=2400;
 let height=320,travel=1,corners=0,target=0,pulse=0,frame=0,timer;
 const ease=t=>t*t*(3-2*t);
 function position(){
  const p=Math.min(1,Math.max(0,scrollY/travel)),open=.45+ease(p)*.55+pulse*.18;
  svg.setAttribute('viewBox',`0 0 600 ${height}`);
  const lx=300-263.5-open*240+587*.55/2,ly=height/2-188-open*height*.45+511*.55/2;
  const rx=300-18+open*240+648*.533/2,ry=height/2-155+open*height*.45+762*.533/2;
  // Both hands turn a quarter turn and move to the other diagonal together.
  left.setAttribute('transform',`translate(${lx+(600-2*lx)*corners} ${ly}) rotate(${90*corners}) scale(.55) translate(-293.5 -255.5)`);
  right.setAttribute('transform',`translate(${rx+(600-2*rx)*corners} ${ry}) rotate(${90*corners}) scale(.533) translate(-324 -381)`);
 }
 function reframe(){
  if(document.hidden||reduced.matches||frame)return;
  const bounds=tile.getBoundingClientRect();if(bounds.bottom<=0||bounds.top>=innerHeight)return;
  const from=corners,start=performance.now();target=target?0:1;
  function animate(now){const t=Math.min(1,(now-start)/duration);corners=from+(target-from)*ease(t);pulse=Math.sin(Math.PI*t);position();frame=t<1?requestAnimationFrame(animate):0;}
  frame=requestAnimationFrame(animate);
 }
 function fit(){const width=heading.clientWidth;if(!width)return;
  const lines=[...heading.children];
  for(const line of lines)line.style.fontSize='100px';
  const widest=Math.max(...lines.map(line=>line.getBoundingClientRect().width));
  if(widest)for(const line of lines)line.style.fontSize=`${100*width/widest}px`;
  height=heading.getBoundingClientRect().height/width*600;travel=Math.max(1,tile.getBoundingClientRect().top+scrollY+tile.offsetHeight);position();
 }
 function motionPreference(){clearInterval(timer);if(reduced.matches){cancelAnimationFrame(frame);frame=0;corners=target;pulse=0;position();}else timer=setInterval(reframe,interval);}
 const observer=new ResizeObserver(fit);observer.observe(tile);
 document.fonts.ready.then(fit);addEventListener('scroll',position,{passive:true});reduced.addEventListener('change',motionPreference);fit();motionPreference();
 addEventListener('pagehide',()=>{clearInterval(timer);cancelAnimationFrame(frame);observer.disconnect();removeEventListener('scroll',position);reduced.removeEventListener('change',motionPreference);},{once:true});
})();
