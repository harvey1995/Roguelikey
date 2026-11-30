'use strict';
window.Game = (()=>{
 const G={version:2,storageOK:true},clone=v=>JSON.parse(JSON.stringify(v));G.clone=clone;G.debugEnabled=()=>DEMO_CONFIG.debugEnabled===1;
 G.escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 G.$=(s,r=document)=>r.querySelector(s);G.$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const paths={clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2',elite:'M5 4l15 15M19 4 4 19M3 8l5-5M16 21l5-5M3 16l5 5M16 3l5 5',boss:'M3 5l9-3 9 3v7c0 5-9 9-9 9s-9-4-9-9ZM8 7.5l8 8M16 7.5l-8 8',event:'M3 5c3-2 6-2 9 0 3-2 6-2 9 0v16c-3-2-6-2-9 0-3-2-6-2-9 0ZM12 5v16',shop:'M3 8l3-5h12l3 5M3 8h18v3c0 3-4 3-5 0-1 3-7 3-8 0-1 3-5 3-5 0ZM5 14v7h14v-7M10 21v-6h4v6',recruit:'M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21v-3c0-5 14-5 14 0v3M18 8h4M20 6v4',rest:'M3 21h18M5 21V4h14v17M9 4V2h6v2M9 9h6M9 14h6',life:'M12 21S2 14 2 7a5 5 0 0 1 10-1A5 5 0 0 1 22 7c0 7-10 14-10 14Z',hope:'M12 2l3 6 7 4-7 4-3 6-3-6-7-4 7-4Z',ingots:'M3 16l4-9h10l4 9-3 4H6ZM7 7l3 9h11M3 16h7l-4 4M10 16l7-9',relic:'M8 3h8l5 7-9 11L3 10ZM3 10h18M8 3l4 7 4-7M12 10v11',settings:'M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',log:'M5 3h14v18H5ZM9 7h6M9 11h6M9 15h4',restart:'M4 10a8 8 0 1 1 1 8M4 4v6h6',check:'M4 12l5 5L20 6',lamp:'M8 7h8l3 13H5ZM9 3h6v4M12 10v6',key:'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 11l8 8M16 15l3-3M19 18l3-3',undo:'M8 5 2 11l6 6M2 11h12a7 7 0 0 1 7 7',redo:'M16 5l6 6-6 6M22 11H10a7 7 0 0 0-7 7'};
 G.icon=name=>`<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${paths[name]||paths.event}"/></svg>`;
 G.types={elite:{label:'紧急作战',en:'COMBAT'},boss:{label:'险路恶敌',en:'DREADFUL FOE'},event:{label:'不期而遇',en:'ENCOUNTER'},shop:{label:'诡意行商',en:'TRADER'},recruit:{label:'干员招募',en:'RECRUITMENT'},rest:{label:'安全的角落',en:'SAFE HOUSE'}};
 G.operators=window.DEMO_OPERATORS;G.operatorIds=Object.keys(G.operators);G.operatorAliases={banner:'vanguard',sword:'guard',artillery:'sniper',chorus:'medic'};
 G.portrait=(id,label='')=>{const source=DEMO_ASSETS.portraits[id]||'',style='--portrait-image:url('+JSON.stringify(source)+')';return `<span class="operator-portrait" role="img" aria-label="${G.escape(label||G.operators[id]?.name||id)}" style="${G.escape(style)}"><img data-portrait="${G.escape(id)}" src="${G.escape(source)}" alt="" aria-hidden="true"></span>`;};
 G.sortedSquad=()=>[...G.run.squad].sort((a,b)=>G.operatorIds.indexOf(a)-G.operatorIds.indexOf(b));
 G.stableJSON=v=>JSON.stringify(v,(_,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])):x);
 G.hash=v=>{let h=2166136261;for(const x of G.stableJSON(v)){h^=x.charCodeAt(0);h=Math.imul(h,16777619);}return(h>>>0).toString(16);};
 G.migrateState=s=>{if(!s||!Array.isArray(s.squad))return s;s.squad=[...new Set(s.squad.map(id=>G.operatorAliases[id]||id))];if(s.battle?.units){const used=new Set();s.battle.units=s.battle.units.filter(u=>{u.id=G.operatorAliases[u.id]||u.id;if(used.has(u.id))return false;used.add(u.id);return true;});}return s;};
 G.migrateSession=session=>{if(!session)return session;G.migrateState(session.state);G.migrateState(session.initial);for(const h of session.history||[]){G.migrateState(h.before);G.migrateState(h.after);if(h.details?.operator)h.details.operator=G.operatorAliases[h.details.operator]||h.details.operator;}return session;};
 G.relics={compass:{name:'生锈的罗盘',description:'每次作战胜利额外获得 1 源石锭。'},lamp:{name:'不熄的灯',description:'全队攻击力与治疗量提升 15%。'},key:{name:'守灯人的钥匙',description:'每次作战初始部署费用增加 8 点。'},shell:{name:'潮汐的赠礼',description:'全队生命值提升 25%。'}};
 G.read=key=>{try{return JSON.parse(localStorage.getItem(`${DEMO_CONFIG.storagePrefix}:${key}`));}catch{return null;}};
 G.write=(key,value)=>{try{localStorage.setItem(`${DEMO_CONFIG.storagePrefix}:${key}`,JSON.stringify(value));return true;}catch{G.storageOK=false;return false;}};
 G.normalize=(data,theme=G.theme||'blue')=>{
  if(!data||!Array.isArray(data.maps))throw Error('配置缺少地图');
  const out=clone(data),floorUsed=new Set();
  out.maps.forEach((f,i)=>{
   if(!f||!Array.isArray(f.nodes))throw Error('地图结构错误');
   let serial=Number.isInteger(f.serial)&&f.serial>0?f.serial:i+1;while(floorUsed.has(serial))serial++;floorUsed.add(serial);f.serial=serial;f.id=`LV-${serial}`;
   const mapping=new Map(),used=new Set();
   f.nodes.forEach((n,j)=>{if(!n)throw Error('节点结构错误');let s=Number.isInteger(n.serial)&&n.serial>0?n.serial:j+1;while(used.has(s))s++;used.add(s);mapping.set(n.id,`MP-${serial}-${s}`);n.serial=s;});
   f.start=mapping.get(f.start)||f.start;
   f.nodes.forEach(n=>{n.id=mapping.get(n.id);if(Array.isArray(n.links))n.links=n.links.map(id=>mapping.get(id)||id);if(n.type==='battle')n.type='elite';if(n.choices)for(const c of n.choices)if(c.operator)c.operator=G.operatorAliases[c.operator]||c.operator;if(typeof n.identifier!=='string'||['COMBAT OPERATION','EMERGENCY OPERATION','ROGUE TRADER'].includes(n.identifier))n.identifier=G.types[n.type]?.en||'';});
   f.nextNodeSerial=Math.max(Number.isInteger(f.nextNodeSerial)?f.nextNodeSerial:1,...[...used].map(s=>s+1));
  });
  out.copy={...clone(DEMO_THEMES[theme]?.copy||window.DEMO_COPY),...(out.copy||{})};delete out.copy.footerStatus;return {maps:out.maps,copy:out.copy,nextFloorSerial:Math.max(Number.isInteger(out.nextFloorSerial)?out.nextFloorSerial:1,...out.maps.map(f=>f.serial+1)),background:typeof out.background==='string'&&out.background?out.background:DEMO_THEMES[theme].background,colors:{...DEMO_THEMES[theme].colors,...out.colors},themePackVersion:3};
 };
 G.validate=data=>{
  const errors=[];if(!data||!Array.isArray(data.maps)||!data.maps.length||data.maps.length>8)return ['配置需包含 1–8 层地图。'];
  const floorIds=new Set();
  for(const [i,f]of data.maps.entries()){
   const p=`第 ${i+1} 层`;if(!f||typeof f!=='object'){errors.push(`${p}：层结构无效。`);continue;}
   if(typeof f.id!=='string'||!f.id||floorIds.has(f.id))errors.push(`${p}：层编号为空或重复。`);floorIds.add(f.id);
   if(typeof f.title!=='string'||!f.title.trim())errors.push(`${p}：请填写层标题。`);
   if(!Array.isArray(f.nodes)||!f.nodes.length||f.nodes.length>60){errors.push(`${p}：需有 1–60 个节点。`);continue;}
   const ids=new Set(f.nodes.filter(Boolean).map(n=>n.id));if(ids.size!==f.nodes.length)errors.push(`${p}：节点编号重复或缺失。`);if(!ids.has(f.start))errors.push(`${p}：起点不存在。`);
   for(const n of f.nodes){
    if(!n||typeof n!=='object'){errors.push(`${p}：节点结构无效。`);continue;}
    if(typeof n.id!=='string'||typeof n.title!=='string'||!n.title.trim()||typeof n.description!=='string')errors.push(`${p}/${n.id}：请填写节点标题和描述。`);
    if(!G.types[n.type])errors.push(`${p}/${n.id}：节点类型无效。`);
    if(!Number.isFinite(n.x)||n.x<3||n.x>97||!Number.isFinite(n.y)||n.y<10||n.y>88)errors.push(`${p}/${n.id}：横向范围 3–97，纵向范围 10–88。`);
    if(!Array.isArray(n.links)||n.links.some(id=>!ids.has(id)||id===n.id)||new Set(n.links).size!==n.links.length)errors.push(`${p}/${n.id}：后继连线无效。`);
    if(n.battle!=null&&(!Number.isInteger(n.battle)||n.battle<0||n.battle>5))errors.push(`${p}/${n.id}：作战难度需为 0–5。`);
    if(n.type==='event'){
     if(typeof n.body!=='string'||!Array.isArray(n.choices)||!n.choices.length||n.choices.length>8)errors.push(`${p}/${n.id}：需有事件正文及 1–8 个选项。`);
     else for(const c of n.choices){
      if(!c||typeof c.label!=='string'||!c.label.trim()){errors.push(`${p}/${n.id}：选项缺少文案。`);continue;}
      if(c.relic&&!G.relics[c.relic])errors.push(`${p}/${n.id}：收藏品不存在。`);
      if(c.operator&&!G.operators[c.operator])errors.push(`${p}/${n.id}：干员不存在。`);
      for(const [kind,values]of Object.entries({effects:c.effects,cost:c.cost}))if(values!=null){if(typeof values!=='object'||Array.isArray(values))errors.push(`${p}/${n.id}：资源格式错误。`);else for(const [k,v]of Object.entries(values))if(!['life','maxLife','hope','ingots'].includes(k)||!Number.isInteger(v)||Math.abs(v)>99999||(kind==='cost'&&v<0))errors.push(`${p}/${n.id}：资源数量无效。`);}
     }
    }
   }
   const visited=new Set(),stack=new Set();let cycle=false;function visit(id){if(stack.has(id)){cycle=true;return;}if(visited.has(id))return;visited.add(id);stack.add(id);const n=f.nodes.find(n=>n?.id===id);if(Array.isArray(n?.links))n.links.forEach(visit);stack.delete(id);}visit(f.start);
   if(cycle)errors.push(`${p}：路线不能循环。`);if(f.nodes.some(n=>!visited.has(n?.id)))errors.push(`${p}：所有节点都必须从起点可达。`);
  }
  if(!data.copy||typeof data.copy!=='object'||Array.isArray(data.copy)||Object.values(data.copy).some(v=>typeof v!=='string'))errors.push('文案配置必须是文字内容。');return [...new Set(errors)];
 };
 G.migrateProfile=(id,data)=>{if(!data||data.themePackVersion>=3)return G.normalize(data||DEMO_THEMES[id],id);const normalized=G.normalize(data,id),legacy=window.DEMO_THEME_MIGRATION?.[id],defaults=G.normalize(DEMO_THEMES[id],id);if(legacy&&G.hash(normalized.maps)===legacy.mapsHash){normalized.maps=defaults.maps;normalized.nextFloorSerial=defaults.nextFloorSerial;}if(legacy){const copy=clone(defaults.copy);for(const[k,v]of Object.entries(data.copy||{}))if(v!==legacy.copy[k])copy[k]=v;delete copy.footerStatus;normalized.copy=copy;}return normalized;};
 G.profiles={};for(const[id,t]of Object.entries(DEMO_THEMES)){let data=G.read('profile-v2:'+id);if(!data&&id==='blue')data=G.read('content');try{data=G.migrateProfile(id,data||t);if(G.validate(data).length)throw Error();G.profiles[id]=data;}catch{G.profiles[id]=G.normalize(t,id);}}
 G.theme=G.read('theme-v2');if(!DEMO_THEMES[G.theme])G.theme=DEMO_THEMES[DEMO_CONFIG.defaultTheme]?DEMO_CONFIG.defaultTheme:'volcano';
 G.newSeed=()=>Date.now().toString(36).toUpperCase()+'-'+Math.floor(Math.random()*1679616).toString(36).toUpperCase();
 G.seedNumber=seed=>{let h=2166136261;for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0||1;};
 G.random=()=>{let x=G.run.rng>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;G.run.rng=x>>>0;return G.run.rng/4294967296;};
 G.freshState=(theme,seed)=>({theme,seed,rng:G.seedNumber(seed),floor:0,current:null,active:null,visited:[],resources:clone(DEMO_CONFIG.initialResources),squad:[...DEMO_CONFIG.initialSquad],relics:['compass'],shopPurchases:[],finished:false,failed:false,battle:null,log:[]});
 G.freshSession=(theme=G.theme,seed=G.newSeed())=>{const state=G.freshState(theme,seed);return {schemaVersion:2,theme,seed,configSignature:JSON.stringify(G.profiles[theme].maps),initial:clone(state),state,history:[],cursor:0};};
 G.validState=(s,maps=G.maps)=>{
  if(!s||!Number.isInteger(s.floor)||!maps[s.floor]||!s.resources||!['life','maxLife','hope','ingots'].every(k=>Number.isFinite(s.resources[k])&&s.resources[k]>=0)||s.resources.maxLife<1||s.resources.life>s.resources.maxLife)return false;
  const ids=new Set(maps[s.floor].nodes.map(n=>n.id));
  if((s.active&&!ids.has(s.active))||(s.current&&!ids.has(s.current))||!Array.isArray(s.visited)||s.visited.some(id=>!ids.has(id)))return false;
  if(!Array.isArray(s.squad)||s.squad.length>12||new Set(s.squad).size!==s.squad.length||s.squad.some(id=>!G.operators[id])||!Array.isArray(s.relics)||s.relics.some(id=>!G.relics[id])||!Array.isArray(s.shopPurchases)||!Array.isArray(s.log))return false;
  if(!Number.isFinite(s.rng)||typeof s.seed!=='string')return false;
  if(s.battle){const b=s.battle;if(!ids.has(b.nodeId)||!Number.isFinite(b.time)||!Number.isFinite(b.dp)||!Number.isFinite(b.life)||!Number.isInteger(b.total)||b.total<1||b.total>40||!Array.isArray(b.units)||!Array.isArray(b.enemies)||b.units.length>12||b.enemies.length>40)return false;if(b.units.some(u=>!G.operators[u.id]||!Number.isInteger(u.r)||u.r<0||u.r>4||!Number.isInteger(u.c)||u.c<1||u.c>6||!['up','right','down','left'].includes(u.dir)||!Number.isFinite(u.hp)||!Number.isFinite(u.maxHp)||u.maxHp<=0))return false;if(b.enemies.some(e=>!Number.isFinite(e.c)||!Number.isFinite(e.r)||!Number.isFinite(e.hp)||!Number.isFinite(e.maxHp)||e.maxHp<=0))return false;}
  return true;
 };
 function legacySession(){
  const old=G.read('run'),content=G.read('content')||{maps:window.DEMO_MAPS};if(!old||!Array.isArray(content.maps)||!G.maps[old.floor])return null;
  const s=G.freshSession(),state=s.state,f=content.maps[old.floor],target=G.maps[old.floor];if(!f?.nodes)return null;
  const mapID=(fi,id)=>{if(!id)return null;const source=content.maps[fi]?.nodes||[],targets=G.maps[fi]?.nodes||[];const index=source.findIndex(n=>n.id===id);if(index>=0)return targets[index]?.id;const match=/^[cl](\d+)$/.exec(id);return match?targets.find(n=>n.serial===Number(match[1]))?.id:targets.find(n=>n.id===id)?.id;};const ids=new Map(f.nodes.map((n,i)=>[n.id,target.nodes[i]?.id]));for(const node of target.nodes)ids.set((old.floor===0?'c':'l')+node.serial,node.id);state.floor=old.floor;state.current=ids.get(old.current)||null;state.visited=(old.visited||[]).map(id=>ids.get(id)).filter(Boolean);state.resources={...state.resources,...old.resources};state.squad=[...new Set((old.squad||state.squad).map(id=>G.operatorAliases[id]||id))].filter(id=>G.operators[id]);state.relics=(old.relics||state.relics).filter(id=>G.relics[id]);state.finished=!!old.finished;state.failed=!!old.failed;state.log=old.log||[];
  state.shopPurchases=(old.shopPurchases||[]).map(k=>{const [fi,id,item]=k.split(':');return `${fi}:${mapID(Number(fi),id)||id}:${item}`;});const last=state.shopPurchases.at(-1)?.split(':');if(last&&Number(last[0])===state.floor&&!state.visited.includes(last[1])&&(state.current?target.nodes.find(n=>n.id===state.current)?.links||[]:[target.start]).includes(last[1]))state.active=last[1];s.initial=clone(state);return G.validState(state)?s:null;
 }
 G.loadTheme=id=>{G.theme=id;G.maps=clone(G.profiles[id].maps);G.copy=clone(G.profiles[id].copy);G.defaults=G.normalize(DEMO_THEMES[id]);let saved=G.migrateSession(G.read('session-v2:'+id));if(saved?.schemaVersion===2&&(!saved.configSignature||saved.configSignature===JSON.stringify(G.maps))&&Array.isArray(saved.history)&&Number.isInteger(saved.cursor)&&saved.cursor>=0&&saved.cursor<=saved.history.length&&G.validState(saved.state))G.session=saved;else G.session=id==='blue'?(legacySession()||G.freshSession()):G.freshSession();G.run=G.session.state;if(G.run.battle&&!G.run.battle.ended)G.run.battle.paused=true;G.selected=G.run.active||G.available()[0]||G.run.current||G.maps[G.run.floor].start;};
 G.floor=()=>G.maps[G.run.floor];G.getNode=id=>G.floor().nodes.find(n=>n.id===id);
 // Map percentages project to a fictional coordinate grid: right is east, up is north.
 G.nodeCoordinates=node=>{const o={latitudeMinutes:2174,longitudeMinutes:567,x:8,y:49,minutesPerUnit:1,...DEMO_CONFIG.coordinateOrigin};const format=(value,positive,negative)=>{const rounded=Math.round(value),total=Math.abs(rounded);return `${rounded<0?negative:positive} ${String(Math.floor(total/60)).padStart(2,'0')}° ${String(total%60).padStart(2,'0')}′`;};return `${format(o.latitudeMinutes+(o.y-(node?.y??o.y))*o.minutesPerUnit,'N','S')} / ${format(o.longitudeMinutes+((node?.x??o.x)-o.x)*o.minutesPerUnit,'E','W')}`;};
 G.currentCoordinates=()=>G.nodeCoordinates(G.getNode(G.run.active||G.run.current||G.floor().start));
 G.available=()=>{if(G.run.finished||G.run.failed)return [];if(G.run.active)return [G.run.active];return G.run.current?(G.getNode(G.run.current)?.links||[]):[G.floor().start];};
 G.save=()=>{G.session.state=G.run;G.session.configSignature=JSON.stringify(G.maps);G.write('session-v2:'+G.theme,G.session);G.write('theme-v2',G.theme);const el=G.$('#save-status');if(el)el.textContent=G.storageOK?'坐标已自动保存':'坐标未保存，请复制旅程码留存';};
 G.touchBattle=()=>{clearTimeout(G.saveTimer);G.saveTimer=setTimeout(G.save,400);};
 G.log=text=>G.run.log.push({floor:G.floor().title,text});
 let depth=0;G.act=(kind,label,fn,details={})=>{if(depth){fn();return;}const before=clone(G.run);depth++;try{fn();}catch(e){G.run=before;G.session.state=before;throw e;}finally{depth--;}const after=clone(G.run);if(JSON.stringify(before)===JSON.stringify(after))return;G.session.history.splice(G.session.cursor);G.session.history.push({kind,label,details:clone(details),nodeId:after.active||after.current,floorId:G.maps[after.floor].id,time:new Date().toISOString(),before,after});G.session.cursor=G.session.history.length;G.save();G.render?.();};
 G.effects=effects=>{for(const[k,v]of Object.entries(effects||{}))if(k in G.run.resources)G.run.resources[k]=Math.max(k==='maxLife'?1:0,Math.min(99999,G.run.resources[k]+v));G.run.resources.life=Math.min(G.run.resources.life,G.run.resources.maxLife);};
 G.canAfford=cost=>Object.entries(cost||{}).every(([k,v])=>G.run.resources[k]>=v);
 G.addRelic=id=>{if(!G.run.relics.includes(id))G.run.relics.push(id);};
 G.beginNode=node=>{if(!G.available().includes(node.id))return false;if(!G.run.active)G.act('enter',`进入 ${node.title}`,()=>{G.run.active=node.id;G.log(`选定路线 · ${node.title}`);},{node:node.id});return true;};
 G.finishNode=node=>{if(!G.run.visited.includes(node.id)){G.run.visited.push(node.id);G.log(`完成探索 · ${node.title}`);}G.run.current=node.id;G.run.active=null;if(G.run.resources.life<=0)G.run.failed=true;else if(!node.links.length&&G.run.floor===G.maps.length-1)G.run.finished=true;};
 G.complete=node=>{G.act('complete',`完成 ${node.title}`,()=>G.finishNode(node));G.closeModal();G.afterComplete();};
 G.afterComplete=()=>{G.selected=G.available()[0]||G.run.current||G.floor().start;G.render?.();if(G.run.failed)G.fail();else if(G.run.finished)G.showEnding();else if(G.run.current&&!G.getNode(G.run.current)?.links.length)G.showNextFloor();};
 G.showNextFloor=()=>{const floor=G.floor(),next=G.maps[G.run.floor+1];if(!next)return;const expand=value=>String(value||'').replace(/\{(floor|next)\}/g,(_,key)=>(key==='floor'?floor:next).title);G.modal(expand(G.copy.layerTitle),`<div class="modal-body"><div class="ending-mark">NEXT.</div><p>${G.escape(expand(G.copy.layerBody))}</p><div class="reward-row layer-summary-stats"><div class="reward-tile"><b>${G.run.visited.length}</b><small>本层探索节点</small></div><div class="reward-tile"><b>${G.run.relics.length}</b><small>随行收藏品</small></div><div class="reward-tile"><b>${G.run.resources.life}</b><small>剩余生命</small></div></div><div class="modal-actions"><button class="secondary-button" id="layer-close">返回地图</button><button class="primary-button" id="next-floor">前往${G.escape(next.title)}</button></div></div>`,{eyebrow:'LAYER COMPLETE'});G.$('#layer-close').onclick=G.closeModal;G.$('#next-floor').onclick=()=>{G.act('floor','前往下一层',()=>{G.run.floor++;G.run.current=null;G.run.active=null;G.run.visited=[];G.run.battle=null;});G.selected=G.floor().start;G.closeModal();G.render?.();};};
 G.restart=()=>{window.Battle?.detach();G.session=G.freshSession();G.run=G.session.state;G.selected=G.floor().start;G.log(`远征启程 · ${DEMO_THEMES[G.theme].short}`);G.session.initial=clone(G.run);G.save();G.render?.();};
 G.switchTheme=id=>{if(!DEMO_THEMES[id]||id===G.theme)return;window.Battle?.detach();if(G.run.battle&&!G.run.battle.ended)G.run.battle.paused=true;G.save();G.closeModal();G.loadTheme(id);G.save();G.render?.();};
 G.applyContent=data=>{const normalized=G.normalize(data),errors=G.validate(normalized);if(errors.length)throw Error(errors.join('\n'));const profiles=clone(G.profiles);if(data.themeProfiles)for(const[id,p]of Object.entries(data.themeProfiles)){if(!DEMO_THEMES[id])continue;const n=G.normalize(p,id),e=G.validate(n);if(e.length)throw Error(e.join('\n'));profiles[id]=n;}profiles[G.theme]=clone(normalized);G.profiles=profiles;for(const[id,p]of Object.entries(profiles))G.write('profile-v2:'+id,p);G.maps=clone(normalized.maps);G.copy=clone(normalized.copy);G.restart();};
 G.restoreState=(snapshot,cursor)=>{window.Battle?.detach();G.closeModal();G.session.cursor=cursor;G.run=clone(snapshot);if(G.run.battle&&!G.run.battle.ended)G.run.battle.paused=true;G.session.state=G.run;G.selected=G.run.active||G.available()[0]||G.run.current||G.floor().start;G.save();G.render?.();};
 G.seek=cursor=>{if(!Number.isInteger(cursor)||cursor<0||cursor>G.session.history.length)return;G.restoreState(cursor?G.session.history[cursor-1].after:G.session.initial,cursor);};
 G.undoJourney=()=>{const cursor=G.session.cursor;if(cursor>0)G.restoreState(G.session.history[cursor-1].before,cursor-1);};
 G.redoJourney=()=>{const cursor=G.session.cursor;if(cursor<G.session.history.length)G.restoreState(G.session.history[cursor].after,cursor+1);};
 G.assets=()=>[...['life','maxLife','hope','ingots'].map((id,i)=>({id:'resource:'+id,name:['目标生命','生命上限','希望','源石锭'][i],category:'资产'})),...Object.entries(G.relics).map(([id,r])=>({id:'relic:'+id,name:r.name,category:'道具',unique:true})),...Object.entries(G.operators).map(([id,o])=>({id:'operator:'+id,name:o.name,category:'干员',role:o.role,unique:true}))].map(a=>({...a,label:a.category+' · '+a.name})).sort((a,b)=>['资产','道具','干员'].indexOf(a.category)-['资产','道具','干员'].indexOf(b.category)||a.name.localeCompare(b.name,'zh-Hans-CN',{numeric:true}));
 G.grant=(assetId,quantity)=>{const a=G.assets().find(a=>a.id===assetId);if(!a||!Number.isInteger(quantity)||quantity<1||quantity>99999)throw Error('请填写有效的资产与正整数数量');const[kind,id]=assetId.split(':');if(a.unique&&quantity!==1)throw Error('唯一资产数量须为 1');if(kind==='relic'&&G.run.relics.includes(id)||kind==='operator'&&G.run.squad.includes(id))throw Error('已拥有该资产');G.act('grant',`添加 ${a.name} × ${quantity}`,()=>{if(kind==='resource'){G.effects({[id]:quantity});if(G.run.battle&&!G.run.battle.ended)G.run.battle.life=G.run.resources.life;}else if(kind==='relic')G.addRelic(id);else G.run.squad.push(id);},{asset:assetId,quantity});};
 G.journeyPayload=()=>({format:'abyssal-echo-journey',schemaVersion:2,theme:G.theme,config:clone(G.profiles[G.theme]),session:clone(G.session)});
 G.journeyCode=()=>{const bytes=new TextEncoder().encode(JSON.stringify(G.journeyPayload()));let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return 'AE2:'+btoa(raw);};
 G.importJourney=text=>{if(typeof text!=='string'||text.length>12000000)throw Error('旅程码格式或大小无效');let data;try{const raw=text.trim();data=raw.startsWith('AE2:')?JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(raw.slice(4)),c=>c.charCodeAt(0)))):JSON.parse(raw);}catch{throw Error('无法识别旅程码，请检查是否完整复制');}if(data.format!=='abyssal-echo-journey'||data.schemaVersion!==2||!DEMO_THEMES[data.theme])throw Error('不是支持的旅程记录');const config=G.normalize(data.config,data.theme),errors=G.validate(config),s=G.migrateSession(data.session);if(errors.length)throw Error(errors.join('\n'));if(!s||!Array.isArray(s.history)||s.history.length>1000||!Number.isInteger(s.cursor)||s.cursor<0||s.cursor>s.history.length||!G.validState(s.initial,config.maps)||!G.validState(s.state,config.maps)||s.history.some(h=>typeof h.label!=='string'||!G.validState(h.before,config.maps)||!G.validState(h.after,config.maps)))throw Error('旅程记录缺失或包含无效步骤');window.Battle?.detach();G.save();G.theme=data.theme;G.profiles[G.theme]=config;G.write('profile-v2:'+G.theme,config);G.maps=clone(config.maps);G.copy=clone(config.copy);G.defaults=G.normalize(DEMO_THEMES[G.theme]);G.session=clone(s);G.run=G.session.state;if(G.run.battle&&!G.run.battle.ended)G.run.battle.paused=true;G.selected=G.run.active||G.available()[0]||G.run.current||G.floor().start;G.closeModal();G.save();G.render?.();};
 G.toast=message=>{const el=G.$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(G.toastTimer);G.toastTimer=setTimeout(()=>el.classList.remove('show'),3000);};
 // Keep the page at its original position while either overlay root is occupied.
 let backgroundScroll=null;
 G.syncOverlayScroll=()=>{
  const open=['#modal-root','#editor-root'].some(id=>(G.$(id)?.childElementCount||0)>0),body=document.body,html=document.documentElement;
  if(open&&!backgroundScroll){
   const keys=['position','top','left','right','width','overflow','paddingRight'],gap=Math.max(0,(window.innerWidth||0)-(html.clientWidth||window.innerWidth||0));
   const padding=parseFloat((typeof getComputedStyle==='function'?getComputedStyle(body):body.style).paddingRight)||0;
   backgroundScroll={x:window.scrollX||0,y:window.scrollY||0,body:Object.fromEntries(keys.map(key=>[key,body.style[key]||''])),overflow:html.style.overflow||'',overscroll:html.style.overscrollBehavior||''};
   html.style.overflow='hidden';html.style.overscrollBehavior='none';
   Object.assign(body.style,{position:'fixed',top:`${-backgroundScroll.y}px`,left:`${-backgroundScroll.x}px`,right:'auto',width:'100%',overflow:'hidden'});
   if(gap)body.style.paddingRight=`${padding+gap}px`;
  }else if(!open&&backgroundScroll){
   const saved=backgroundScroll;backgroundScroll=null;Object.assign(body.style,saved.body);html.style.overflow=saved.overflow;html.style.overscrollBehavior=saved.overscroll;
   window.scrollTo?.(saved.x,saved.y);
  }
 };
 const observeOverlayRoots=()=>{if(typeof MutationObserver!=='function')return;const observer=new MutationObserver(G.syncOverlayScroll);for(const id of ['#modal-root','#editor-root']){const root=G.$(id);if(root)observer.observe(root,{childList:true});}G.syncOverlayScroll();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observeOverlayRoots,{once:true});else observeOverlayRoots();
 let focusBefore=null,closeHandler=null;G.closeModal=()=>{G.$('#modal-root').replaceChildren();G.syncOverlayScroll();closeHandler=null;if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});};G.requestClose=()=>closeHandler?closeHandler():G.closeModal();
 G.modal=(title,body,options={})=>{if(!G.$('.modal'))focusBefore=document.activeElement;closeHandler=options.onClose||null;const root=G.$('#modal-root');root.innerHTML=`<div class="modal-backdrop"><section class="modal ${options.wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-header"><div><small>${G.escape(options.eyebrow||'FIELD ARCHIVE')}</small><h2 id="modal-title">${G.escape(title)}</h2></div><button class="close-button" aria-label="${G.escape(options.closeLabel||'关闭')}">×</button></header>${body}</section></div>`;G.syncOverlayScroll();G.$('.close-button',root).onclick=G.requestClose;G.$('.modal-backdrop',root).onclick=e=>{if(e.target===e.currentTarget)G.requestClose();};G.$('.modal',root).focus({preventScroll:true});return root;};
 G.confirm=(title,text,action)=>{G.modal(title,`<div class="modal-body"><p>${G.escape(text)}</p><div class="modal-actions"><button class="secondary-button" id="confirm-cancel">取消</button><button class="primary-button" id="confirm-yes">确认</button></div></div>`);G.$('#confirm-cancel').onclick=G.closeModal;G.$('#confirm-yes').onclick=()=>{G.closeModal();action();};};
 G.fail=()=>{G.run.failed=true;G.save();G.render?.();G.modal(G.copy.failureTitle,`<div class="modal-body"><div class="event-visual">${G.icon('life')}</div><p>${G.escape(G.copy.failureBody)}</p><div class="modal-actions"><button class="primary-button" id="ending-restart">重新启程</button></div></div>`);G.$('#ending-restart').onclick=()=>{G.closeModal();G.restart();};};
 G.showEnding=()=>{G.modal(G.copy.endingTitle,`<div class="modal-body"><div class="ending-mark">FIN.</div><p>${G.escape(G.copy.endingBody)}</p><div class="reward-row"><div class="reward-tile"><b>${G.run.log.filter(l=>l.text.startsWith('完成探索')).length}</b><small>探索节点</small></div><div class="reward-tile"><b>${G.run.relics.length}</b><small>随行收藏品</small></div><div class="reward-tile"><b>${G.run.resources.life}</b><small>剩余生命</small></div></div><div class="modal-actions"><button class="secondary-button" id="ending-close">返回地图</button><button class="primary-button" id="ending-restart">再次启程</button></div></div>`,{eyebrow:'EXPEDITION COMPLETE'});G.$('#ending-close').onclick=G.closeModal;G.$('#ending-restart').onclick=()=>{G.closeModal();G.restart();};};
 G.loadTheme(G.theme);return G;
})();
