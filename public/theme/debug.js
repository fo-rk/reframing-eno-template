(() => {
 if(!new URLSearchParams(location.search).has('debug'))return;
 const body=document.body,key='eno:reframing:debug-colours',valid=value=>/^#[\da-f]{6}$/i.test(value);
 const fields=[['main','Light purple'],['light','Green'],['dark','Dark blue']];
 const originals=Object.fromEntries(fields.map(([name])=>[name,body.style.getPropertyValue('--'+name).trim()]));
 const originalIntro=body.style.getPropertyValue('--intro');
 let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')}catch{}
 const style=document.createElement('style');style.textContent=`
 .theme-debug{position:fixed;right:16px;bottom:16px;z-index:1000;width:min(300px,calc(100vw - 32px));padding:16px;border:1px solid #d4d4d4;border-radius:12px;background:#fff;color:#172033;box-shadow:0 6px 30px #0002;font:14px/1.4 system-ui,sans-serif;isolation:isolate}
 .theme-debug fieldset{margin:0;padding:0;border:0;display:grid;gap:12px}.theme-debug legend{margin-bottom:12px;font-weight:650}.theme-debug label{display:grid;grid-template-columns:1fr 40px 84px;gap:8px;align-items:center}.theme-debug input[type=color]{width:40px;height:32px;padding:2px;border:1px solid #ccc;border-radius:4px;background:#fff;cursor:pointer}.theme-debug input[type=text]{min-width:0;width:84px;padding:6px;border:1px solid #ccc;border-radius:4px;color:#172033;background:#fff;font:12px monospace}.theme-debug p{margin:12px 0;font:12px/1.4 system-ui,sans-serif}.theme-debug button{padding:7px 12px;border:1px solid #ccc;border-radius:5px;background:#f7f7f7;color:#172033;font:13px system-ui,sans-serif;cursor:pointer}`;
 document.head.append(style);
 const panel=document.createElement('aside');panel.className='theme-debug';panel.setAttribute('aria-label','Debug colours');
 panel.innerHTML=`<fieldset><legend>Debug colours</legend>${fields.map(([name,label])=>`<label><span>${label}</span><input type="color" data-colour="${name}" aria-label="${label}"><input type="text" data-hex="${name}" aria-label="${label} hex" maxlength="7" spellcheck="false"></label>`).join('')}</fieldset><p>Local preview only. Changes don’t save to Eno.</p><button type="button">Reset colours</button>`;
 body.append(panel);
 function apply(name,value){body.style.setProperty('--'+name,value);body.style.setProperty('--intro','rgb(from var(--light) calc(r + 12) calc(g + 9) calc(b + 11))');panel.querySelector(`[data-colour="${name}"]`).value=value;panel.querySelector(`[data-hex="${name}"]`).value=value;}
 function remember(name,value){if(!valid(value))return;apply(name,value);saved[name]=value;try{sessionStorage.setItem(key,JSON.stringify(saved))}catch{}}
 for(const [name] of fields){apply(name,valid(saved[name])?saved[name]:originals[name]);panel.querySelector(`[data-colour="${name}"]`).addEventListener('input',event=>remember(name,event.target.value));const hex=panel.querySelector(`[data-hex="${name}"]`);hex.addEventListener('input',event=>remember(name,event.target.value));hex.addEventListener('change',()=>{if(!valid(hex.value))hex.value=body.style.getPropertyValue('--'+name).trim();});}
 panel.querySelector('button').onclick=()=>{saved={};try{sessionStorage.removeItem(key)}catch{}for(const [name] of fields)apply(name,originals[name]);body.style.setProperty('--intro',originalIntro);};
})();
