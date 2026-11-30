/* 八个职业，按先锋、近卫、重装、狙击、术师、医疗、辅助、特种排序。 */
window.DEMO_OPERATORS = {
 vanguard:{name:'Relay',role:'先锋',cost:9,hope:2,damage:12,hp:260,range:1,interval:1,ground:true,block:1,skill:'dp',description:'阻挡一名敌人，持续提供额外部署费用。'},
 guard:{name:'Breach',role:'近卫',cost:12,hope:2,damage:26,hp:360,range:1,interval:1.1,ground:true,block:1,description:'高攻击力近战干员，专注拦截强敌。'},
 defender:{name:'Bulwark',role:'重装',cost:16,hope:3,damage:14,hp:650,range:1,interval:1.3,ground:true,block:3,armor:.45,description:'可同时阻挡三名敌人，受到的伤害降低。'},
 sniper:{name:'Parallax',role:'狙击',cost:11,hope:2,damage:18,hp:180,range:3,interval:.8,ground:false,block:0,description:'远距离单体物理攻击，攻击范围随朝向旋转。'},
 caster:{name:'Cinder',role:'术师',cost:17,hope:3,damage:32,hp:170,range:3,interval:1.4,ground:false,block:0,arts:true,description:'术式攻击无视敌方物理护甲。'},
 medic:{name:'Suture',role:'医疗',cost:12,hope:2,damage:24,hp:180,range:3,interval:1,ground:false,block:0,heal:true,description:'持续治疗范围内生命比例最低的友方。'},
 supporter:{name:'Lattice',role:'辅助',cost:13,hope:3,damage:12,hp:190,range:3,interval:1.1,ground:false,block:0,slow:true,arts:true,description:'攻击会让目标短暂减速，争取部署时间。'},
 specialist:{name:'Latch',role:'特种',cost:6,hope:3,damage:20,hp:230,range:1,interval:.7,ground:true,block:1,description:'低费用快速拦截，撤回后可立即重新部署。'}
};
