(async () => {
  function load(src) {
    return new Promise((resolve,reject) => {
      const script=document.createElement('script');
      script.src=src;
      script.onload=resolve;
      script.onerror=()=>reject(new Error(src));
      document.head.append(script);
    });
  }
  const local = !window.OFFLINE_RELEASE;
  const roots=local ? {'桥架模型2.0':'桥架模型','桥架模型1.0':'桥架模型/versions/1.0','设备模型2.0':'设备模型','设备模型1.0':'设备模型/versions/1.0','建筑模型':'建筑模型'} :
    Object.fromEntries(['桥架模型2.0','桥架模型1.0','设备模型2.0','设备模型1.0','建筑模型'].map(n=>[n,n]));
  const el=id=>document.getElementById(id);
  window.LOCAL_PROJECTS={};
  await Promise.all(Object.values(roots).map(root=>load('../'+root+'/data/config/manifest.js').catch(()=>{})));
  const found=Object.keys(LOCAL_PROJECTS);
  const query=new URLSearchParams(location.search);
  await load(location.origin==='http://127.0.0.1:8769'?'/installation-current.js':'data/schemes/方案.js');
  for(const [kind,id,preferred] of [['bridge','bridgeVersion','桥架模型2.0'],['equipment','equipmentVersion','设备模型2.0']]){
    const select=el(id);
    select.add(new Option('发布内置模型','builtin'));
    for(const name of found.filter(n=>LOCAL_PROJECTS[n].kind===kind)) select.add(new Option(name,name));
    select.value=query.get(kind)||(local&&found.includes(preferred)?preferred:'builtin');
    if(select.selectedIndex<0)select.value='builtin';
  }
  const schemeSelect=el('scheme');
  for(const [key,s] of Object.entries(INSTALLATION_SCHEMES))schemeSelect.add(new Option(s.name,key));
  schemeSelect.value=query.get('scheme')||'current';
  if(schemeSelect.selectedIndex<0)schemeSelect.value='current';
  const bn=el('bridgeVersion').value,en=el('equipmentVersion').value;
  el('applyVersion').onclick=()=>{ location.search=new URLSearchParams({bridge:el('bridgeVersion').value,equipment:el('equipmentVersion').value,scheme:schemeSelect.value}); };
  el('scan').onclick=()=>location.reload();
  await load(bn==='builtin'?'models/bridge/viewer_data.js':'../'+roots[bn]+'/'+LOCAL_PROJECTS[bn].bridge);
  await load('data/generated/assembly.js');
  const cfg=SITE_ASSEMBLY, scheme=INSTALLATION_SCHEMES[schemeSelect.value];
  window.ACTIVE_SCHEME_KEY=schemeSelect.value;
  let assets=cfg.assets;
  if(en!=='builtin')assets=Object.fromEntries(Object.entries(LOCAL_PROJECTS[en].assets).map(([id,a])=>[id,{...a,path:'../'+roots[en]+'/'+a.path}]));
  const missing=[];
  for(const key of ['equipment','foundations']){
    cfg[key]=scheme[key].filter(p=>{
      if(assets[p.asset])return true;
      missing.push(p.id);
      return false;
    }).map(p=>structuredClone(p));
  }
  const used=new Set([...cfg.equipment,...cfg.foundations].map(p=>p.asset));
  cfg.assets=Object.fromEntries(Object.entries(assets).filter(([id])=>used.has(id)));
  el('scanStatus').textContent=(found.length?'已识别 '+found.join('、'):'使用内置模型')+(missing.length?'。缺少模型 '+missing.join('、'):'');
  const building=found.includes('建筑模型')?'../'+roots['建筑模型']+'/':'models/building/';
  const bm=LOCAL_PROJECTS['建筑模型'];
  for(const src of [building+(bm?.model||'model_data.js'),'data/generated/building.js','data/generated/collisions.js',building+(bm?.style||'building_style.js'),building+(bm?.measure||'building_measure.js')])await load(src);
  if(bn==='桥架模型1.0'||en!=='builtin'||schemeSelect.value!=='current'){
    ASSEMBLY_COLLISIONS.intersections=[];
    ASSEMBLY_COLLISIONS.normal_contacts=[];
    document.querySelector('.status').textContent='当前组合需重新进行碰撞校核';
  }
  await load('viewer/viewer.js');
  await load('viewer/安装维护.js');
})().catch(e=>document.getElementById('loading').textContent='加载失败 '+e.message);
