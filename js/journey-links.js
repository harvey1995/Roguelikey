'use strict';
(()=>{
 const G=Game;
 const isLink=()=>window.location?.hash?.startsWith('#/');
 G.restoreJourneyLink=()=>{
  if(!isLink())return '';
  let code;
  try{code=decodeURIComponent(window.location.hash.slice(2));}catch{return '短码格式不正确，请检查链接。';}
  if(!/^[A-Za-z0-9_-]{1,32}$/.test(code))return '短码格式不正确，请检查链接。';
  const links=window.DEMO_LINKS;
  if(!links||typeof links!=='object'||Array.isArray(links))return '短链关联文件未正确加载，请稍后重试。';
  if(!Object.hasOwn(links,code))return '短码不存在，请检查链接。';
  const progress=links[code];
  if(typeof progress!=='string'||!progress.startsWith('KEY:'))return '短链对应的旅程进度无效。';
  try{G.importJourney(progress);}catch{return '短链对应的旅程进度无效。';}
  G.session.shortCode=code;G.save();
  // Consume a successful link once; later refreshes resume the saved journey.
  try{
   const url=new URL(window.location.href);url.hash='';
   window.history.replaceState(window.history.state,'',url.href);
  }catch{
   return '已载入旅程；刷新前请移除地址中的短码，避免重新载入。';
  }
  return `已载入旅程 · ${code}`;
 };
 window.addEventListener('hashchange',()=>{
  if(!isLink())return;
  G.save();
  // Re-enter the normal loading flow so the linked theme is ready before display.
  window.location.reload();
 });
})();
