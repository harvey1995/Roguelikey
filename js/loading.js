'use strict';
(()=>{
 const loading=window.DEMO_LOADING,root=document.documentElement;
 const loader=document.getElementById('startup-loader'),app=document.querySelector('.app-shell');
 if(!loading||!loader)return;
 let started=false,finished=false;
 const retry=document.getElementById('startup-retry'),message=document.getElementById('startup-message');
 retry.onclick=()=>window.location.reload();
 function offerRetry(){if(finished)return;message.textContent='载入未完成，请稍候或重试。';retry.hidden=false;}
 function onError(event){if(event.target?.tagName==='SCRIPT'||event.target===window)offerRetry();}
 window.addEventListener('error',onError,true);
 const slowTimer=setTimeout(offerRetry,15000);
 // Wait for the active background, including a bundled fallback, but do not
 // hold the game indefinitely for a custom image that never responds.
 function backgroundReady(){
  const image=document.getElementById('world-background-image');
  if(!image||!image.getAttribute('src'))return Promise.resolve();
  return new Promise(resolve=>{
   let settled=false;
   const timer=setTimeout(finish,4000);
   function finish(){if(settled)return;settled=true;clearTimeout(timer);image.removeEventListener('load',check);image.removeEventListener('error',check);resolve();}
   function check(){if(!image.complete)return;if(image.naturalWidth&&typeof image.decode==='function')image.decode().then(finish,()=>{if(image.complete)finish();});else finish();}
   image.addEventListener('load',check);image.addEventListener('error',check);check();
  });
 }
 loading.ready=async()=>{
  if(started)return;started=true;
  await backgroundReady();
  finished=true;clearTimeout(slowTimer);window.removeEventListener('error',onError,true);
  requestAnimationFrame(()=>{
   root.classList.remove('is-loading');app?.removeAttribute('inert');app?.removeAttribute('aria-busy');
   loader.classList.add('is-leaving');
   const remove=()=>loader.remove();
   loader.addEventListener('transitionend',event=>{if(event.target===loader&&event.propertyName==='opacity')remove();},{once:true});
   setTimeout(remove,220);
  });
 };
})();
