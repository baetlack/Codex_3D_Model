(async()=>{
  for(let i=0;i<600&&!window.assemblyViewer;i++)await new Promise(resolve=>setTimeout(resolve,100));
  const viewer=window.assemblyViewer;
  if(!viewer)return;
  const panel=document.getElementById('installation');
  panel.insertAdjacentHTML('beforeend','<form><label>位号<select name="part"></select></label><label>X (mm)<input required name="x" type="number" step="any"></label><label>Y (mm)<input required name="y" type="number" step="any"></label><label>原点标高 EL (m)<input required name="z" type="number" step="any"></label><label>朝向 (°)<input required name="angle" type="number" step="any"></label><button>预览调整</button><button type="button" id="saveScheme">保存方案</button><p role="status"></p></form>');
  const form=panel.querySelector('form'), fields=form.elements;
  const entries=[...viewer.cfg.equipment,...viewer.cfg.foundations].sort((a,b)=>a.id.localeCompare(b.id));
  const status=form.querySelector('p');
  const scheme=INSTALLATION_SCHEMES[ACTIVE_SCHEME_KEY];
  for(const p of entries)fields.part.add(new Option(p.id+' '+p.name,p.id));
  function fill(){
    const p=entries.find(p=>p.id===fields.part.value);
    if(!p)return;
    [fields.x.value,fields.y.value]=p.position_mm;
    fields.z.value=+(viewer.cfg.local_z0_EL+p.position_mm[2]/1000).toFixed(9);
    fields.angle.value=p.rotation_deg;
  }
  fields.part.onchange=fill;
  fill();
  form.onsubmit=e=>{
    e.preventDefault();
    const p=entries.find(p=>p.id===fields.part.value);
    const position=[fields.x.valueAsNumber,fields.y.valueAsNumber,+((fields.z.valueAsNumber-viewer.cfg.local_z0_EL)*1000).toFixed(6)];
    const angle=fields.angle.valueAsNumber;
    if(!p||![...position,angle].every(Number.isFinite))return;
    const original=[...scheme.equipment,...scheme.foundations].find(item=>item.id===p.id);
    const previous=p.position_mm.join(', ');
    viewer.updatePlacement(p.id,position,angle);
    Object.assign(original,{position_mm:position,rotation_deg:angle});
    status.textContent='已预览：'+previous+' → '+position.join(', ')+' mm';
  };
  const local = location.origin === 'http://127.0.0.1:8769';
  let revision = window.INSTALLATION_REVISION;
  async function send(path, payload) {
    const response = await fetch(path, {
      method: 'POST',
      body: JSON.stringify({...payload, revision})
    });
    const data = await response.json();
    if (!response.ok) throw Error(data.error || response.status);
    revision = data.revision;
    return data;
  }
  const history = document.createElement('details');
  async function refreshHistory() {
    const response = await fetch('/installation-history', {cache:'no-store'});
    if (!response.ok) throw Error(response.status);
    const {entries} = await response.json();
    const heading = document.createElement('summary');
    heading.textContent = '历史修改与回溯';
    history.replaceChildren(heading);
    for (const entry of entries) {
      const row = document.createElement('div');
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = entry.time + ' · ' + entry.action + ' · ' + entry.changes.length + ' 项';
      details.append(summary);
      for (const change of entry.changes) {
        const line = document.createElement('p');
        line.textContent = change.scheme + ' / ' + change.id + '：' + change.before.join(', ') + ' → ' + change.after.join(', ');
        details.append(line);
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = '恢复到此条保存后的状态';
      button.onclick = async () => {
        if (!confirm('恢复全部安装方案到 ' + entry.time + ' 的状态？本次恢复也会写入历史。')) return;
        try {
          const result = await send('/restore-installation', {id:entry.id});
          if (result.changes) location.reload();
          else status.textContent = '当前已是该记录的状态。';
        } catch (error) { status.textContent = '恢复失败：' + error.message; }
      };
      row.append(details, button);
      history.append(row);
    }
  }
  if (local) {
    panel.append(history);
    refreshHistory().catch(error => { status.textContent = '历史加载失败：' + error.message; });
  }
  document.getElementById('saveScheme').onclick=async()=>{
    if(location.origin==='http://127.0.0.1:8769'){
      try {
        const result = await send('/save-installation', {schemes:INSTALLATION_SCHEMES});
        status.textContent = result.changes ? '已保存到总装的安装方案。' : '没有需要保存的调整。';
        await refreshHistory();
      }catch(error){status.textContent='保存失败：'+error.message;}
      return;
    }
    const source='window.INSTALLATION_SCHEMES = '+JSON.stringify(INSTALLATION_SCHEMES,null,2)+';\n';
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    const link=document.createElement('a');
    link.href=url;
    link.download='方案.js';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    status.textContent='已导出。用下载的方案.js替换总装的 data/schemes 目录里的同名文件，重新打开即可使用。';
  };
})();
