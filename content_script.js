// content_script.js
(async function(){
  function getConfigs(){
    return new Promise(resolve=> chrome.storage.sync.get({configs:[]}, res=> resolve(res.configs || [])));
  }

  const configs = await getConfigs();
  if(!configs || !configs.length) return;

  const url = location.href;

  function matches(pattern){
    if(!pattern) return false;
    const p = pattern.trim();
    try{
      if(p.startsWith('http://') || p.startsWith('https://')){
        const u = new URL(p);
        // match if origin/hostname/path appear in the current url
        return url.includes(u.origin) || url.includes(u.hostname) || url.includes(u.pathname);
      }
    }catch(e){
      // fallthrough
    }
    // fallback: substring match or hostname exact
    return url.includes(p) || location.hostname === p;
  }

  const targets = configs.filter(c=> matches(c.pattern));
  if(!targets.length) return;

  async function fetchIP(){
    try{
      const resp = await fetch('https://api.ipify.org?format=json');
      if(!resp.ok) return null;
      const j = await resp.json();
      return j.ip;
    }catch(e){
      return null;
    }
  }

  const ip = await fetchIP();
  if(!ip) return;

  targets.forEach(entry => {
    const id = entry.elementId;
    if(!id) return;

    function tryInject(){
      const el = document.getElementById(id);
      if(!el) return false;
      const tag = (el.tagName || '').toUpperCase();
      if(tag === 'INPUT' || tag === 'TEXTAREA'){
        el.value = ip;
        el.dispatchEvent(new Event('input', {bubbles: true}));
      }else{
        el.textContent = ip;
      }
      return true;
    }

    if(!tryInject()){
      // retry for a short while (max ~5s) to handle dynamic pages
      let attempts = 0;
      const iv = setInterval(()=>{
        attempts++;
        if(tryInject() || attempts > 50) clearInterval(iv);
      }, 100);
    }
  });
})();
