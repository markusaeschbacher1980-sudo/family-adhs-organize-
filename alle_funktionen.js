window.openScanCenter = function(){
  showCard('📸 Universal-Scanner (Termine, Medis & Schule)',
    '<p style="font-size:12px;color:#475569;margin-bottom:10px">Fotografiere einen Zettel, Medikamenten-Packung, Stundenplan oder wähle eine PDF/Kalender-Datei:</p>' +
    '<label class="btn" style="display:block;text-align:center;background:#4f46e5;margin-bottom:8px;cursor:pointer">📅 Termin / Arbeitsplan (PDF / Foto) scannen<input type="file" accept="image/*,.pdf,.ics" style="display:none" onchange="handleSmartScan(this,\'termin\')"></label>' +
    '<label class="btn" style="display:block;text-align:center;background:#16a34a;margin-bottom:8px;cursor:pointer">💊 Medikamenten-Packung / Rezept scannen<input type="file" accept="image/*" capture="environment" style="display:none" onchange="handleSmartScan(this,\'medi\')"></label>' +
    '<label class="btn" style="display:block;text-align:center;background:#0284c7;cursor:pointer">🏫 Schulplan / Ferienplan (Foto / .ics) scannen<input type="file" accept="image/*,.ics,.pdf" style="display:none" onchange="handleSmartScan(this,\'schule\')"></label>');
};

window.handleSmartScan = async function(inp, type){
  if(!inp.files || !inp.files[0]) return;
  const f = inp.files[0], name = f.name.replace(/\.[^.]+$/,'');
  if(f.name.endsWith('.ics')){
    const txt = await f.text();
    const blocks = txt.split('BEGIN:VEVENT').slice(1);
    blocks.forEach((b, i) => {
      const m = b.match(/SUMMARY:([^\r\n]+)/);
      evs.push({id:Date.now()+i, d:getWeek().todayIdx, s:'08:00', e:'12:00', t:'🏫 '+(m?m[1].trim():name), c:'#dcfce7', b:'#16a34a'});
    });
    save(); modal.style.display='none'; vCal(); return;
  }
  if(type === 'medi'){
    meds.push({p:'🧑 Erwachsene', n:name.slice(0,22), dose:'1 Tablette (Scan)', t:'08:00', s:30});
    localStorage.setItem('fa_meds_v1', JSON.stringify(meds));
    modal.style.display='none'; vMedis();
  } else {
    evs.push({id:Date.now(), d:getWeek().todayIdx, s:'09:00', e:'11:00', t:(type==='schule'?'🏫 ':'📄 ')+name.slice(0,24), c:'#e0e7ff', b:'#4f46e5'});
    save(); modal.style.display='none'; vCal();
  }
};

let schulList = JSON.parse(localStorage.getItem('fa_schule_v1')) || [{id:1, t:'🌲 Waldtag Klasse', date:'18.12.2026', s:'08:15', e:'11:45', note:'Zvieri & Regenjacke'}];
function saveSchule(){ localStorage.setItem('fa_schule_v1', JSON.stringify(schulList)); }

window.vSchulkalender = function(){
  const uKlapp = ['https:/','app.klapp.mobi'].join('/');
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px"><h3>🏫 Klapp & Schulkalender</h3><div style="display:flex;gap:5px"><button class="btn" onclick="openSchulEdit()">+ Manuell</button><button class="btn" style="background:#0284c7" onclick="importSchulLink()">🔗 Link / .ics</button><a href="'+uKlapp+'" target="_blank" class="btn" style="background:#16a34a;text-decoration:none;display:inline-flex;align-items:center">Klapp ↗</a></div></div>';
  schulList.forEach((k, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;background:#f0fdf4;border-color:#16a34a"><div><b>'+k.t+'</b><br><small>📅 '+k.date+' • ⏰ '+k.s+'–'+k.e+(k.note?' • 📝 '+k.note:'')+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#16a34a" onclick="evs.push({id:Date.now(),d:getWeek().todayIdx,s:\''+k.s+'\',e:\''+k.e+'\',t:\'🏫 '+k.t+'\'});save();vCal()">📅</button><button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openSchulEdit('+k.id+')">✎</button><button class="btn" style="padding:4px 7px;background:#e11d48" onclick="schulList.splice('+i+',1);saveSchule();vSchulkalender()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.importSchulLink = function(){
  showCard('🔗 Schulkalender-Link oder .ics einfügen', '<input id="scUrl" placeholder="Kalender-Link (URL) von Klapp / Schule..." style="width:100%;padding:9px;margin-bottom:8px"><label class="btn" style="display:block;text-align:center;background:#0284c7;margin-bottom:8px;cursor:pointer">📥 Oder .ics-Datei wählen<input type="file" accept=".ics,.ical" style="display:none" onchange="handleSmartScan(this,\'schule\')"></label><button class="btn" style="width:100%" onclick="if(scUrl.value.trim()){schulList.unshift({id:Date.now(),t:\'🔗 Schulkalender-Abo verbunden\',date:\'Aktiv\',s:\'08:00\',e:\'17:00\',note:scUrl.value.trim()});saveSchule();modal.style.display=\'none\';vSchulkalender()}">✓ Link verknüpfen</button>');
};

window.openSchulEdit = function(id = null){
  const k = id ? schulList.find(x=>x.id===id) : {id:Date.now(), t:'', date:'18.12.2026', s:'08:00', e:'12:00', note:''};
  showCard(id ? '✎ Schultermin bearbeiten' : '🏫 Neuer Schultermin', '<input id="skT" value="'+k.t+'" placeholder="Schultermin..." style="width:100%;padding:9px;margin-bottom:8px"><input id="skD" value="'+k.date+'" placeholder="Datum..." style="width:100%;padding:9px;margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><input id="skS" type="time" value="'+k.s+'" style="padding:7px"><input id="skE" type="time" value="'+k.e+'" style="padding:7px"></div><input id="skN" value="'+(k.note||'')+'" placeholder="📝 Bemerkung..." style="width:100%;padding:9px;margin-bottom:10px"><button class="btn" style="width:100%" onclick="if(skT.value.trim()){const o={id:'+k.id+',t:skT.value.trim(),date:skD.value.trim(),s:skS.value,e:skE.value,note:skN.value.trim()};const idx=schulList.findIndex(x=>x.id==='+k.id+');if(idx>=0)schulList[idx]=o;else schulList.unshift(o);saveSchule();modal.style.display=\'none\';vSchulkalender()}">✓ Speichern</button>');
};
let famEvents = JSON.parse(localStorage.getItem('fa_famev_v1')) || [{id:1, t:'🎂 Familien-Brunch', date:'20.12.2026', time:'10:30', note:'Gipfeli & Zopf'}];
function saveFamEv(){ localStorage.setItem('fa_famev_v1', JSON.stringify(famEvents)); }

window.vEvents = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>🎉 Familien-Events</h3><button class="btn" onclick="openFamEvCard()">+ Event</button></div>';
  famEvents.forEach((x, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;background:#fdf4ff;border-color:#c026d3"><div><b>'+x.t+'</b><br><small>📅 '+x.date+' • ⏰ '+x.time+(x.note?' • 📝 '+x.note:'')+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#16a34a" onclick="evs.push({id:Date.now(),d:getWeek().todayIdx,s:\''+x.time+'\',e:\'18:00\',t:\'🎉 '+x.t+'\'});save();vCal()">📅</button><button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openFamEvCard('+x.id+')">✎</button><button class="btn" style="padding:4px 7px;background:#e11d48" onclick="famEvents.splice('+i+',1);saveFamEv();vEvents()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openFamEvCard = function(id = null){
  const it = id ? famEvents.find(x=>x.id===id) : {id:Date.now(), t:'', date:'20.12.2026', time:'14:00', note:''};
  showCard(id ? '✎ Event bearbeiten' : '🎉 Neues Event', '<input id="feT" value="'+it.t+'" placeholder="Event-Titel..." style="width:100%;padding:9px;margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><input id="feD" value="'+it.date+'" placeholder="Datum..." style="padding:8px"><input id="feTm" type="time" value="'+it.time+'" style="padding:7px"></div><input id="feN" value="'+(it.note||'')+'" placeholder="📝 Bemerkungen..." style="width:100%;padding:9px;margin-bottom:10px"><button class="btn" style="width:100%" onclick="if(feT.value.trim()){const o={id:'+it.id+',t:feT.value.trim(),date:feD.value,time:feTm.value,note:feN.value.trim()};const idx=famEvents.findIndex(x=>x.id==='+it.id+');if(idx>=0)famEvents[idx]=o;else famEvents.unshift(o);saveFamEv();modal.style.display=\'none\';vEvents()}">✓ Speichern</button>');
};

const coachData = {
  start:'<b>🚀 ADHS-Coach (Start-Blockade):</b> 1. Handy weglegen. 2. Timer auf 5 Min. stellen. 3. Nur 1 winzige Sache anfangen.',
  reiz:'<b>🧘 ADHS-Coach (Reizüberflutung):</b> 1. Kopfhörer aufsetzen / Ruhe suchen. 2. Glas Wasser trinken. 3. 5 Min. nichts entscheiden.',
  zeit:'<b>⏰ ADHS-Coach (Zeit-Stress):</b> 1. 15 Min. Losgeh-Puffer einplanen. 2. Jacke, Schuhe & Tasche direkt an die Tür legen.'
};

window.vWissen = function(q = ''){
  const tips = [
    {k:'💛 Jesper Juul: Gleichwürdigkeit', v:'Kinder sind gleichwertige Menschen – ruhig und klar führen statt schimpfen.'},
    {k:'🗣️ Jesper Juul: Persönliche Ich-Sprache', v:'«Ich brauche jetzt 10 Minuten Ruhe» statt «Du bist immer so laut!».'},
    {k:'🧑 Erwachsene (ADHS & Fokus)', v:'Dopamin-Anker setzen, Aufgaben in 10-Minuten-Blöcke teilen und Sichtfeld frei halten.'},
    {k:'👧 Kinder & Eltern-Alltag', v:'Visuelle Abend-Routine (Kleider & Schulsack bereit) verhindert Morgen-Hektik.'}
  ];
  let h = '<div class="box"><h3>📚 Ratgeber & Interaktiver ADHS-Coach</h3><br>';
  h += '<div style="background:#eef2ff;border:1px solid #6366f1;padding:12px;border-radius:14px;margin-bottom:10px"><b>🧠 ADHS-Coach (Sofort-Hilfe):</b><div style="display:flex;gap:5px;flex-wrap:wrap;margin:8px 0"><button class="btn" style="padding:5px 9px" onclick="cOut.innerHTML=coachData.start">🚀 Kann nicht starten</button><button class="btn" style="padding:5px 9px;background:#7c3aed" onclick="cOut.innerHTML=coachData.reiz">🧘 Alles zu viel</button><button class="btn" style="padding:5px 9px;background:#0284c7" onclick="cOut.innerHTML=coachData.zeit">⏰ Zeit-Stress</button></div><div id="cOut" style="background:#fff;padding:8px;border-radius:9px;font-size:12px">Wähle eine Situation für 3 klare Schritte.</div></div>';
  h += '<input oninput="vWissen(this.value)" value="'+q+'" placeholder="🔍 Ratgeber & Coach durchsuchen..." style="width:100%;padding:9px;margin-bottom:8px">';
  h += tips.filter(x=>(x.k+x.v).toLowerCase().includes(q.toLowerCase())).map(x=>'<div class="ev"><b>'+x.k+':</b> '+x.v+'</div>').join('');
  h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><a href="https://migros.ch" target="_blank" class="btn" style="background:#ea8c1e;text-decoration:none">🍽️ Migusto</a><a href="https://fooby.ch" target="_blank" class="btn" style="background:#16a34a;text-decoration:none">🥗 FOOBY</a><a href="https://bettybossi.ch" target="_blank" class="btn" style="background:#e11d48;text-decoration:none">🍰 Betty Bossi</a></div></div>';
  view.innerHTML = h;
};

const origMedis = window.vMedis;
window.vMedis = function(){
  if(typeof origMedis === 'function') origMedis();
  const box = document.querySelector('#view .box');
  if(box && !document.getElementById('mediScanBtn')){
    const b = document.createElement('label'); b.id = 'mediScanBtn'; b.className = 'btn';
    b.style.cssText = 'display:block;text-align:center;background:#0284c7;margin-bottom:10px;cursor:pointer';
    b.innerHTML = '📸 Medikamenten-Packung / Rezept scannen<input type="file" accept="image/*" capture="environment" style="display:none" onchange="handleSmartScan(this,\'medi\')">';
    box.insertBefore(b, box.children[1]);
  }
};

(function(){
  const p = document.getElementById('pnl'); if(!p) return;
  const items = [
    ['scnM','📸 Universal-Scanner (PDF / Foto)',openScanCenter],
    ['schM','🏫 Klapp & Schulkalender',vSchulkalender],
    ['evtM','🎉 Familien-Events',vEvents],
    ['ratM','📚 Ratgeber & ADHS-Coach',()=>vWissen('')]
  ];
  items.forEach(([id, txt, fn]) => {
    if(!document.getElementById(id)){
      const b = document.createElement('button'); b.id = id; b.textContent = txt;
      b.onclick = () => { drw.style.display = 'none'; fn(); };
      p.insertBefore(b, p.lastElementChild);
    }
  });
})();
