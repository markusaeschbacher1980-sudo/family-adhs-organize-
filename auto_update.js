(function(){
  let lastSig = localStorage.getItem('fa_app_sig') || '';

  window.checkAppUpdate = async function(manual = false){
    try {
      const res = await fetch(window.location.pathname + '?nocache=' + Date.now(), {cache: 'no-store'});
      if(!res.ok) return;
      const html = await res.text();
      const sig = String(html.length) + '_' + html.slice(-180);
      if(!lastSig){
        lastSig = sig;
        localStorage.setItem('fa_app_sig', sig);
        if(manual) alert('✅ Deine App ist auf dem aktuellsten Stand!');
        return;
      }
      if(sig !== lastSig){
        localStorage.setItem('fa_app_sig', sig);
        let b = document.getElementById('updToast') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'updToast',style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#16a34a;color:#fff;padding:10px 16px;border-radius:14px;font-size:13px;font-weight:700;z-index:9999;box-shadow:0 8px 20px rgba(0,0,0,.25)'}));
        b.textContent = '🔄 Neue App-Version erkannt – aktualisiere automatisch...';
        setTimeout(() => { window.location.reload(true); }, 1200);
      } else if(manual){
        alert('✅ Deine App ist bereits auf dem neuesten Stand!');
      }
    } catch(e){}
  };

  setTimeout(() => checkAppUpdate(false), 2500);
  setInterval(() => checkAppUpdate(false), 120000);

  setInterval(() => {
    const m = document.getElementById('augM');
    if(m && !document.getElementById('updBtn')){
      const btn = document.createElement('button');
      btn.id = 'updBtn';
      btn.textContent = '🔄 App-Update prüfen';
      btn.onclick = () => { const d = document.getElementById('augD'); if(d) d.style.display='none'; checkAppUpdate(true); };
      m.appendChild(btn);
    }
  }, 1000);
})();
