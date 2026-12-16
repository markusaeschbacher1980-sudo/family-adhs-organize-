(function(){
  const p = new URLSearchParams(window.location.search).get('fam');
  if(p){
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(p))));
      if(data.evs){ evs = data.evs; save(); }
      if(data.rem && typeof remList !== 'undefined'){ remList = data.rem; localStorage.setItem('fa_remlist_v1', JSON.stringify(remList)); }
      window.history.replaceState({}, '', window.location.pathname);
      setTimeout(() => alert('✅ Gemeinsamer Familien-Kalender erfolgreich synchronisiert!'), 400);
    } catch(e){}
  }
})();

window.vFamilyShare = function(){
  const payload = btoa(unescape(encodeURIComponent(JSON.stringify({evs, rem: typeof remList !== 'undefined' ? remList : []}))));
  const shareUrl = window.location.origin + window.location.pathname + '?fam=' + payload;
  let h = '<div class="box"><h3>👨‍👩‍👧‍👦 Gemeinsamer Familien-Kalender (Mehrere Mitglieder)</h3><p style="font-size:13px;color:#475569;margin:8px 0 12px">Teile diesen Live-Link per WhatsApp, AirDrop oder SMS mit deiner Partnerin / Familie. Sobald sie den Link öffnen, haben alle denselben Kalenderstand:</p>';
  h += '<button class="btn" style="width:100%;background:#16a34a;margin-bottom:8px" onclick="navigator.clipboard.writeText(\''+shareUrl+'\');if(navigator.share)navigator.share({title:\'Unser Familien-Kalender\',url:\''+shareUrl+'\'});else alert(\'✅ Familien-Link kopiert! Jetzt in WhatsApp einfügen.\')">📲 Familien-Link per WhatsApp / AirDrop teilen</button>';
  h += '<div style="background:#f8fafc;border:1px solid #cbd5e1;padding:10px;border-radius:12px;margin-top:10px"><b style="font-size:13px">☁️ Oder per iCloud-Familienordner abgleichen:</b><div style="display:flex;gap:6px;margin-top:8px"><button class="btn" style="flex:1;background:#0284c7" onclick="const a=document.createElement(\'a\');a.href=URL.createObjectURL(new Blob([JSON.stringify({evs})],{type:\'application/json\'}));a.download=\'FamilyADHS_Sync.json\';a.click()">📤 Datei sichern</button><label class="btn" style="flex:1;background:#4f46e5;text-align:center;cursor:pointer">📥 Datei laden<input type="file" accept=".json" style="display:none" onchange="this.files[0].text().then(t=>{const d=JSON.parse(t);if(d.evs){evs=d.evs;save();vCal();alert(\'✅ Familienkalender geladen!\')}})"></label></div></div></div>';
  view.innerHTML = h;
};

window.toggleMiniCal = function(){
  const d = document.getElementById('miniDrop'); if(!d) return;
  if(d.style.display === 'block'){ d.style.display = 'none'; return; }
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = (new Date(y,m,1).getDay()+6)%7, days = new Date(y,m+1,0).getDate();
  let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>'<b style="font-size:11px;color:#64748b">'+x+'</b>').join('');
  for(let i=0; i<first; i++) g += '<div></div>';
  for(let day=1; day<=days; day++){
    const isT = day === now.getDate(), isF = (m===11 && day>=19);
    const wIdx = Math.max(0, Math.min(4, ((day - 14) > 0 ? (day - 14) : 0) - 1));
    g += '<button type="button" onclick="kOff='+wIdx+';document.getElementById(\'miniDrop\').style.display=\'none\';vCal()" style="border:none;padding:7px 2px;border-radius:50%;font-size:12px;font-weight:800;cursor:pointer;background:'+(isT?'#4f46e5':(isF?'#dcfce7':'transparent'))+';color:'+(isT?'#fff':(isF?'#166534':'#0f172a'))+'">'+day+'</button>';
  }
  d.innerHTML = '<div style="max-width:340px;margin:0 auto;position:relative;z-index:120"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b>Dezember '+y+' (Tippe auf einen Tag)</b><button type="button" onclick="miniDrop.style.display=\'none\'" style="border:none;background:#e2e8f0;border-radius:50%;width:24px;height:24px;cursor:pointer">✕</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px">'+g+'</div></div>';
  d.style.display = 'block';
};

(function(){
  const mBtn = document.getElementById('mHdr');
  if(mBtn){ mBtn.style.position='relative'; mBtn.style.zIndex='95'; mBtn.onclick = toggleMiniCal; }
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('famBtn')){
    const b = document.createElement('button'); b.id = 'famBtn'; b.textContent = '👨‍👩‍👧‍👦 Familien-Zugriff & Sync';
    b.onclick = () => { drw.style.display = 'none'; vFamilyShare(); };
    p.insertBefore(b, p.children[1]);
  }
})();
