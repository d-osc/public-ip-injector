// options.js
function escapeHtml(s){ return (s||'').toString().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

document.addEventListener('DOMContentLoaded', ()=>{
  const list = document.getElementById('list');
  const patternInput = document.getElementById('pattern');
  const elementIdInput = document.getElementById('elementId');
  const addBtn = document.getElementById('add');
  const saveAllBtn = document.getElementById('saveAll');

  function loadConfigs(cb){
    chrome.storage.sync.get({configs:[]}, res=> cb(res.configs || []));
  }
  function saveConfigs(configs){
    chrome.storage.sync.set({configs}, ()=>{});
  }

  function render(configs){
    list.innerHTML = '';
    if(!configs.length){ list.innerHTML = '<em>ยังไม่มีการตั้งค่า</em>'; return; }
    configs.forEach((c, idx)=>{
      const row = document.createElement('div');
      row.className = 'row';
      row.innerHTML = `<div style="flex:1">${escapeHtml(c.pattern)} &nbsp;→&nbsp; id: <strong>${escapeHtml(c.elementId)}</strong></div>`;
      const del = document.createElement('button'); del.textContent = 'ลบ';
      del.addEventListener('click', ()=>{
        configs.splice(idx,1);
        saveConfigs(configs);
        render(configs);
      });
      row.appendChild(del);
      list.appendChild(row);
    });
  }

  addBtn.addEventListener('click', ()=>{
    const p = patternInput.value.trim();
    const id = elementIdInput.value.trim();
    if(!p || !id){ alert('กรุณากรอกทั้ง pattern และ element id'); return; }
    loadConfigs(configs=>{
      configs.push({pattern: p, elementId: id});
      saveConfigs(configs);
      render(configs);
      patternInput.value = '';
      elementIdInput.value = '';
    });
  });

  saveAllBtn.addEventListener('click', ()=>{
    // data saved on each change; give feedback
    alert('บันทึกแล้ว');
  });

  loadConfigs(render);
});
