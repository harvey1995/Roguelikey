/* Complete theme packages; deploy-time map/copy overrides remain theme-local. */
window.DEMO_THEMES=(()=>{
 const clone=v=>JSON.parse(JSON.stringify(v)),themes=clone(window.DEMO_THEME_PACKS);
 themes.blue.maps=clone(window.DEMO_MAPS||themes.blue.maps);
 themes.blue.copy={...themes.blue.copy,...window.DEMO_COPY};
 themes.blue.nextFloorSerial=window.DEMO_MAP_META?.nextFloorSerial||themes.blue.nextFloorSerial;
 for(const[id,t]of Object.entries(themes)){
  const map=window.DEMO_THEME_MAPS?.[id];
  if(map){t.maps=clone(map.maps);t.nextFloorSerial=map.nextFloorSerial;if(map.background)t.background=map.background;if(map.colors)t.colors={...t.colors,...clone(map.colors)};}
  if(window.DEMO_THEME_COPY?.[id])t.copy={...t.copy,...clone(window.DEMO_THEME_COPY[id])};
  delete t.copy.footerStatus;
 }
 return themes;
})();
