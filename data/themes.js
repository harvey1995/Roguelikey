/* Assemble runtime themes from the single published content file. */
window.DEMO_THEMES=(()=>{
 const content=window.DEMO_CONTENT,clone=value=>JSON.parse(JSON.stringify(value));
 if(content?.format!=='abyssal-echo-config'||content.schemaVersion!==3||!content.profiles)throw Error('默认内容配置格式无效，请检查 data/content.js。');
 const labels={volcano:['其一 · 火山假日','火山假日'],lime:['其二 · 酸橙行旅','酸橙行旅'],blue:['其三 · 深蓝回响','深蓝回响']};
 return Object.fromEntries(Object.entries(labels).map(([id,[name,short]])=>{
  const profile=content.profiles[id];
  if(!Array.isArray(profile?.maps)||!profile.copy||!profile.colors||!profile.background)throw Error(`默认内容缺少 ${short} 的完整配置。`);
  const theme={...clone(profile),id,name,short};delete theme.copy.footerStatus;
  return[id,theme];
 }));
})();
