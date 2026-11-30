/* Independent assets with bundled file-preview support. */
window.DEMO_ASSETS=(()=>{
 const inline=window.DEMO_INLINE_ASSETS||{},scriptSource=document.currentScript?.src;let root;
 try{root=new URL('../',scriptSource||new URL('data/assets.js',document.baseURI).href);}catch{try{root=new URL('./',document.baseURI);}catch{root=null;}}
 const resolve=path=>{try{return new URL(path,root||document.baseURI).href;}catch{return String(path);}};
 const preferInline=window.DEMO_CONFIG?.assetMode==='inline'||(!/^https?:/.test(document.baseURI)||!/^https?:/.test(root?.href||''))&&window.DEMO_CONFIG?.assetMode!=='external';
 const keyFor=path=>{if(inline[path])return path;const value=String(path);if(value.startsWith('assets/'))return value.slice(7);const prefix=resolve('assets/');return value.startsWith(prefix)?value.slice(prefix.length):null;};
 const imageSource=path=>{const key=keyFor(path);if(preferInline&&inline[key])return inline[key];const source=resolve(path),revision=window.DEMO_ASSET_REVISIONS?.[key];return revision&&key?.startsWith('backgrounds/')&&/\.(?:jpe?g|png|webp)$/.test(key)?source+(source.includes('?')?'&':'?')+'v='+revision:source;};
 const ids=['vanguard','guard','defender','sniper','caster','medic','supporter','specialist'];
 const portraits=Object.fromEntries(ids.map(id=>{const path=`assets/portraits/${id}.svg`,source=imageSource(path),revision=window.DEMO_ASSET_REVISIONS?.[`portraits/${id}.svg`]||'3.4';return[id,preferInline?source:source+'?v='+revision];}));
 function recoverImage(img){if(img?.tagName!=='IMG'||img.dataset.assetFallback==='true')return;const key=img.dataset.portrait?`portraits/${img.dataset.portrait}.svg`:img.dataset.asset,fallback=inline[key];if(!fallback)return;const failed=img.currentSrc||img.src;img.dataset.assetFallback='true';img.src=fallback;const portrait=img.closest?.('.operator-portrait');if(portrait)portrait.style.setProperty('--portrait-image','url('+JSON.stringify(fallback)+')');console.warn('[assets] Using bundled image:',key,failed);}
 function setImage(img,path){if(!img||img.dataset.requestedSource===String(path))return;img.dataset.requestedSource=String(path);const key=keyFor(path);if(key)img.dataset.asset=key;else delete img.dataset.asset;delete img.dataset.assetFallback;img.src=imageSource(path);}
 document.addEventListener('error',e=>recoverImage(e.target),true);
 document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('img[data-portrait],img[data-asset]').forEach(img=>{if(img.complete&&!img.naturalWidth)recoverImage(img);}));
 return{root:root?.href||document.baseURI,resolve,imageSource,setImage,recoverImage,preferInline,portraits,backgrounds:{map:resolve('assets/backgrounds/coast.jpg'),battle:resolve('assets/backgrounds/battle.svg')}};
})();
