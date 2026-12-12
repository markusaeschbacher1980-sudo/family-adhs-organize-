let swSync = JSON.parse(localStorage.getItem('o3_sw')) || {ich:{s:7.5,st:28,ok:true},frau:{s:6.5,st:42,ok:false}};
function saveSw(){ localStorage.setItem('o3_sw', JSON.stringify(swSync)); }

const navG = document.querySelector('button[onclick="vGarmin()"]');
if(navG) navG.remove();

window.vWissen = function(q='', tab='adhs'){
  const sl = swSync.ich.ok ? swSync.ich.s : (swSync.frau.ok ? swSync.frau.s : null);
  const st = swSync.ich.ok ? swSync.ich.st : (swSync.frau.ok ? swSync.frau.st : null);
  const info = sl === null
    ? '🔒 <b>Garmin nicht gekoppelt:</b> Bitte im Tab «⌚ Garmin & Kommentare» per Häkchen bestätigen.'
    : ((sl < 6.5 || st > 40) ? '⚠️ <b>Akku-Schutz (😴 '+sl+'h | ⚡ Stress '+st+'):</b> Heute proteinreiche Snacks & 15-Min-Blitzrezept!' : '✅ <b>Gute Energie (😴 '+sl+'h | ⚡ Stress '+st+'):</b> Ideal für Fokus-Aufgaben.');

  let h = '<div class="box" style="max-width:780px;margin:0 auto">';
  h += '<div style="background:linear-gradient(135deg,#d97706,#f59e0b);color:#fff;padding:16px;border-radius:14px;margin-bottom:12px"><h3>📚 ADHS-, Gesundheits- & Familien-Ratgeber</h3><div style="font-size:12px;margin-top:4px">'+info+'</div></div>';
  h += '<div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap">';
  h += '<button class="btn '+(tab==='adhs'?'':'btn-g')+'" onclick="vWissen(\'\',\'adhs\')">🧠 ADHS-Index</button>';
  h += '<button class="btn '+(tab==='garmin'?'':'btn-g')+'" onclick="vWissen(\'\',\'garmin\')">⌚ Garmin & Kommentare</button>';
  h += '<button class="btn '+(tab==='quellen'?'':'btn-g')+'" onclick="vWissen(\'\',\'quellen\')">🇨🇭 Anlaufstellen CH</button>';
  h += '<button class="btn '+(tab==='rezepte'?'':'btn-g')+'" onclick="vWissen(\'\',\'rezepte\')">🛒 Migros / Coop / BB</button></div>';

  if(tab === 'garmin'){
    const card = (who, lbl, bg, col) => {
      const d = swSync[who];
      if(!d.ok) return '<div style="background:'+bg+';padding:14px;border-radius:12px"><b>'+lbl+'</b><p style="font-size:12px;margin-top:6px">🔒 Nicht gekoppelt. Bitte oben rechts per Häkchen bestätigen.</p></div>';
      return '<div style="background:'+bg+';padding:14px;border-radius:12px"><b style="color:'+col+'">'+lbl+' (✓ Gekoppelt)</b><br><br>😴 Schlaf: <b>'+d.s+' Std.</b><br>⚡ Stress: <b>'+d.st+'/100</b></div>';
    };
    h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b>Smartwatch-Status</b><button class="btn" onclick="editSwScores()">✎ Zustimmung & Werte</button></div>';
    h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">'+card('ich','👨 Ich','#faf3dd','#d97706')+card('frau','👩 Frau','#f3e8ff','#7e22ce')+'</div>';
    h += '<b>💬 Familien-Kommentare</b><div style="display:flex;gap:6px;margin:8px 0"><input id="gIn" placeholder="Notiz..." style="flex:1;padding:8px;border:1px solid #e7d8b1;border-radius:8px"><button class="btn" onclick="if(gIn.value){gd.notes.unshift(gIn.value);localStorage.setItem(\'o3_gd\',JSON.stringify(gd));vWissen(\'\',\'garmin\')}">Senden</button></div>';
    h += gd.notes.map((n,i)=>'<div class="ev"><span>'+n+'</span><button class="btn-g" onclick="gd.notes.splice('+i+',1);localStorage.setItem(\'o3_gd\',JSON.stringify(gd));vWissen(\'\',\'garmin\')">✕</button></div>').join('');
  } else if(tab === 'quellen'){
    h += '<div class="ev"><b>🇨🇭 elpos Schweiz:</b> ADHS-Beratung & Kurse <button class="btn" onclick="openExt(\'www.elpos.ch\')">Öffnen ↗</button></div>';
    h += '<div class="ev"><b>🏥 UPD Bern:</b> ADHS-Sprechstunde Bern <button class="btn" onclick="openExt(\'www.upd.ch\')">Öffnen ↗</button></div>';
  } else if(tab === 'rezepte'){
    h += '<div style="display:flex;gap:6px;margin-bottom:10px"><input id="rzQ" placeholder="Zutat/Gericht..." style="flex:1;padding:8px;border:1px solid #e7d8b1;border-radius:8px"></div>';
    h += '<div style="display:flex;gap:6px"><button class="btn" style="background:#ff6600" onclick="openExt(\'migusto.migros.ch/de/rezepte.html?q=\'+encodeURIComponent(rzQ.value||\'schnell\'))">🟠 Migusto ↗</button><button class="btn" style="background:#e11d48" onclick="openExt(\'www.fooby.ch/de/suche.html?query=\'+encodeURIComponent(rzQ.value||\'schnell\'))">🔴 Fooby ↗</button><button class="btn" style="background:#d97706" onclick="openExt(\'www.bettybossi.ch/de/Rezepte/Suche?q=\'+encodeURIComponent(rzQ.value||\'schnell\'))">🟡 Betty Bossi ↗</button></div>';
  } else {
    h += '<div class="ev"><b>🧠 Aufschieberitis:</b> Nur 5-Minuten-Timer stellen & 5 Teile wegräumen.</div>';
    h += '<div class="ev"><b>💊 Rebound am Abend:</b> 30 Min. vor Wirkungs-Ende proteinreichen Snack essen & 15 Min. Reizpause.</div>';
    h += '<div class="ev"><b>👧 Gefühlssturm (Kind):</b> Ruhig bleiben, Reize dimmen, erst nach dem Sturm reden.</div>';
    h += '<div class="ev"><b>🥗 Dopamin & Ernährung:</b> Proteinreiches Frühstück (Eier, Quark, Nüsse) stabilisiert Konzentration.</div>';
  }
  document.getElementById('view').innerHTML = h + '</div>';
};

window.editSwScores = function(){
  let m = document.getElementById('swModal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'swModal',style:'position:fixed;inset:0;background:rgba(40,30,10,.6);display:flex;align-items:center;justify-content:center;z-index:90;padding:14px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:440px"><div style="display:flex;align-items:center;margin-bottom:10px"><button class="xbtn" onclick="swModal.style.display=\'none\'">✕</button><h3>⌚ Smartwatch-Zustimmung</h3></div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">' +
      '<div style="background:#faf3dd;padding:10px;border-radius:10px"><b>👨 Ich</b><br><label style="font-size:11px"><input id="ok_ich" type="checkbox" '+(swSync.ich.ok?'checked':'')+'> Kopplung erlauben</label><br><br>Schlaf: <input id="s_ich" type="number" step="0.5" value="'+swSync.ich.s+'" style="width:55px"><br>Stress: <input id="st_ich" type="number" value="'+swSync.ich.st+'" style="width:55px"></div>' +
      '<div style="background:#f3e8ff;padding:10px;border-radius:10px"><b>👩 Frau</b><br><label style="font-size:11px"><input id="ok_frau" type="checkbox" '+(swSync.frau.ok?'checked':'')+'> Kopplung erlauben</label><br><br>Schlaf: <input id="s_frau" type="number" step="0.5" value="'+swSync.frau.s+'" style="width:55px"><br>Stress: <input id="st_frau" type="number" value="'+swSync.frau.st+'" style="width:55px"></div>' +
    '</div><button class="btn" style="width:100%" onclick="swSync={ich:{ok:ok_ich.checked,s:Number(s_ich.value),st:Number(st_ich.value)},frau:{ok:ok_frau.checked,s:Number(s_frau.value),st:Number(st_frau.value)}};saveSw();swModal.style.display=\'none\';vWissen(\'\',\'garmin\')">✓ Speichern</button></div>';
};

const prevVW = window.vWissen;
window.vWissen = function(q='', tab='adhs'){
  prevVW(q, tab);
  const tabBar = document.querySelector('#view .box > div:nth-child(2)');
  if(tabBar){
    tabBar.insertAdjacentHTML('afterbegin', '<button class="btn '+(tab==='eltern'?'':'btn-g')+'" onclick="vWissen(\'\',\'eltern\')">👨‍👩‍👧 Eltern & Familie</button>');
  }
  if(tab === 'eltern'){
    const box = document.querySelector('#view .box');
    const keep = box.children.item(0).outerHTML + box.children.item(1).outerHTML;
    box.innerHTML = keep +
      '<div class="ev"><b>👨‍👩‍👧 Abendroutine ohne Machtkampf:</b> Fester 3-Schritte-Ablauf (Pyjama -> Zähneputzen -> 1 Geschichte).</div>' +
      '<div class="ev"><b>⏱ Bildschirmzeit klar regeln:</b> Vor dem Start abmachen, wann Schluss ist, und den App-Wecker klingeln lassen.</div>' +
      '<div class="ev"><b>🏫 Schule & Nachteilsausgleich (CH):</b> Bei ADHS besteht Anspruch auf Nachteilsausgleich (mehr Zeit, ruhiger Arbeitsplatz).</div>' +
      '<div class="ev"><b>💬 Entscheidungsmüdigkeit vermeiden:</b> Statt offener Fragen zwei klare Optionen geben («Zuerst Socken oder Pullover?»).</div>';
  }
};

function filterRatgeber(q){
  const term = q.toLowerCase();
  document.querySelectorAll('#view .box .ev').forEach(el => {
    el.style.display = el.textContent.toLowerCase().includes(term) ? 'flex' : 'none';
  });
}

const vwWithSearch = window.vWissen;
window.vWissen = function(q='', tab='adhs'){
  vwWithSearch(q, tab);
  const tabBar = document.querySelector('#view .box > div:nth-child(2)');
  if(tabBar && tab !== 'garmin' && tab !== 'rezepte'){
    tabBar.insertAdjacentHTML('afterend', '<input id="rgSearch" oninput="filterRatgeber(this.value)" placeholder="🔍 Suchhilfe: Stichwort eingeben (z.B. Schlaf, Schule, Rebound, Routine)..." style="width:100%;padding:9px 12px;border:1px solid #d97706;border-radius:12px;margin-bottom:12px;font-size:13px;background:#fff">');
  }
};

window.vFind = function(q=''){
  const list = dg.filter(x => x.toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box" style="max-width:650px;margin:0 auto"><h3>🔍 Wo ist was? (Suchhilfe)</h3><br>';
  h += '<div style="display:flex;gap:6px;margin-bottom:12px"><input id="fSrch" oninput="vFind(this.value)" value="'+q+'" placeholder="🔍 Gegenstand oder Ort suchen..." style="flex:1;padding:9px;border:1px solid #d97706;border-radius:12px"><button class="btn" onclick="let x=prompt(\'Was & Wo?\');if(x){dg.push(x);localStorage.setItem(\'o3_dg\',JSON.stringify(dg));vFind()}">+ Ort</button></div>';
  document.getElementById('view').innerHTML = h + list.map(x=>'<div class="ev">📍 '+x+'</div>').join('') + '</div>';
  const inp = document.getElementById('fSrch'); if(inp && q){ inp.focus(); inp.setSelectionRange(q.length, q.length); }
};

const vwRec = window.vWissen;
window.vWissen = function(q='', tab='adhs'){
  vwRec(q, tab);
  const tabBar = document.querySelector('#view .box > div:nth-child(2)');
  if(tabBar && !tabBar.innerHTML.includes('rezepte')){
    tabBar.insertAdjacentHTML('beforeend', '<button class="btn '+(tab==='rezepte'?'':'btn-g')+'" onclick="vWissen(\'\',\'rezepte\')">🛒 Rezepte (Migros / Coop / BB)</button>');
  }
  if(tab === 'rezepte'){
    const box = document.querySelector('#view .box');
    const keep = box.children.item(0).outerHTML + box.children.item(1).outerHTML;
    let rHtml = '<div style="background:#faf3dd;padding:12px;border-radius:12px;margin-bottom:12px">';
    rHtml += '<b>🔍 Eigene Zutat oder Rezept suchen:</b>';
    rHtml += '<div style="display:flex;gap:6px;margin:8px 0"><input id="rzQ" placeholder="z.B. Pasta, Rösti, Poulet, Gemüsesuppe..." style="flex:1;padding:8px;border:1px solid #d97706;border-radius:8px;background:#fff"></div>';
    rHtml += '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn" style="background:#ff6600" onclick="openExt(\'migusto.migros.ch/de/rezepte.html?q=\'+encodeURIComponent(rzQ.value||\'schnell\'))">🟠 Migros Migusto ↗</button><button class="btn" style="background:#e11d48" onclick="openExt(\'www.fooby.ch/de/suche.html?query=\'+encodeURIComponent(rzQ.value||\'schnell\'))">🔴 Coop Fooby ↗</button><button class="btn" style="background:#d97706" onclick="openExt(\'www.bettybossi.ch/de/Rezepte/Suche?q=\'+encodeURIComponent(rzQ.value||\'schnell\'))">🟡 Betty Bossi ↗</button></div></div>';
    rHtml += '<b>⚡ 15-Minuten-ADHS-Blitzrezepte (mit 1-Klick-Einkaufsliste):</b><br><br>';
    rHtml += '<div class="ev"><div><b>🍝 One-Pot-Pasta (15 Min.)</b><div style="font-size:11px">Alles in einem Topf – kaum Abwasch</div></div><button class="btn" onclick="ek.push(\'Teigwaren, Cherrytomaten, Mozzarella, Basilikum\');localStorage.setItem(\'o3_ek\',JSON.stringify(ek));alert(\'✓ Zutaten in Einkaufsliste!\')">+ Einkauf</button></div>';
    rHtml += '<div class="ev"><div><b>🧀 Schnelle Älplermagronen & Apfelmus (20 Min.)</b><div style="font-size:11px">Proteinreich & sättigend</div></div><button class="btn" onclick="ek.push(\'Hörnli, Kartoffeln, Reibkäse, Rahm, Apfelmus\');localStorage.setItem(\'o3_ek\',JSON.stringify(ek));alert(\'✓ Zutaten in Einkaufsliste!\')">+ Einkauf</button></div>';
    rHtml += '<div class="ev"><div><b>🍳 Rösti-Pfanne mit Spiegelei (15 Min.)</b><div style="font-size:11px">Wenig Aufwand, viel Energie</div></div><button class="btn" onclick="ek.push(\'Fertig-Rösti, Eier, Schnittlauch, Salat\');localStorage.setItem(\'o3_ek\',JSON.stringify(ek));alert(\'✓ Zutaten in Einkaufsliste!\')">+ Einkauf</button></div>';
    box.innerHTML = keep + rHtml;
  }
};
