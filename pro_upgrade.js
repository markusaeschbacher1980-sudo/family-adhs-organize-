window.proCfg = JSON.parse(
  localStorage.getItem('fa_procfg') || 'null'
) || {
  bg: '#f1f5f9', card: '#ffffff', btn: '#4f46e5',
  mBg: '#f8fafc', mFg: '#0f172a', mBd: '#334155',
  side: 'left', hidden: [], order: []
};
function saveProCfg() {
  localStorage.setItem('fa_procfg',
    JSON.stringify(proCfg));
  applyProDesign();
}
function applyProDesign() {
  let st = document.getElementById('proCss');
  if (!st) {
    st = document.createElement('style');
    st.id = 'proCss';
    document.head.appendChild(st);
  }
  const s = proCfg.side === 'right' ?
    'left:auto;right:0;' : 'left:0;right:auto;';
  st.textContent = 'body{background:' + proCfg.bg +
    ' !important;} .box{background:' + proCfg.card +
    ' !important;} .btn{background:' + proCfg.btn +
    ' !important;} #pnl{position:fixed;top:0;bottom:0;' +
    s + 'width:260px;overflow-y:auto;} #pnl button{' +
    'background:' + proCfg.mBg + ' !important;color:' +
    proCfg.mFg + ' !important;border:1.5px solid ' +
    proCfg.mBd + ' !important;}';
  syncMenuOrder();
}
function syncMenuOrder() {
  const btns = Array.from(pnl.querySelectorAll('button'));
  btns.forEach(b => {
    const t = b.textContent.trim();
    b.style.display = proCfg.hidden.includes(t) ?
      'none' : 'flex';
  });
  proCfg.order.forEach(t => {
    const f = btns.find(b => b.textContent.trim() === t);
    if (f) pnl.appendChild(f);
  });
}
applyProDesign();
window.wkOffset = 0;
window.wkView = true;
vCal = function() {
  if (typeof checkOb === 'function' && checkOb()) return;
  const dn = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  const base = new Date();
  base.setDate(base.getDate() + (wkOffset * 7));
  const mon = new Date(base);
  mon.setDate(base.getDate() - ((base.getDay() + 6) % 7));
  const days = dn.map((s, i) => {
    const dt = new Date(mon);
    dt.setDate(mon.getDate() + i);
    return { s, num: dt.getDate(), idx: i,
      iso: dt.toISOString().split('T')[0] };
  });
  let h = typeof renderMiniHtml === 'function' ?
    renderMiniHtml() : '';
  h += '<div class="box"><div style="display:flex;' +
    'justify-content:space-between;align-items:center;' +
    'margin-bottom:6px;gap:4px"><div>' +
    '<button class="btn" style="padding:4px 8px" ' +
    'onclick="wkOffset--;vCal()">◀</button> ' +
    '<button class="btn" style="padding:4px 8px" ' +
    'onclick="wkOffset=0;vCal()">Heute</button> ' +
    '<button class="btn" style="padding:4px 8px" ' +
    'onclick="wkOffset++;vCal()">▶</button></div>' +
    '<button class="btn" style="padding:4px 9px" ' +
    'onclick="wkView=!wkView;vCal()">' +
    (wkView ? '1 Tag' : '7 Tage Woche') +
    '</button></div>';
  const cols = wkView ? days : [days[selDay]];
  h += '<div style="display:grid;grid-template-' +
    'columns:34px repeat(' + cols.length + ',1fr);' +
    'text-align:center;font-size:11px;font-weight:800;' +
    'margin-bottom:4px"><div></div>' + cols.map(d =>
    '<div onclick="selDay=' + d.idx + ';vCal()" ' +
    'style="padding:4px 0;border-radius:6px;cursor:' +
    'pointer;background:' + (d.idx===selDay ?
    proCfg.btn : '#f1f5f9') + ';color:' +
    (d.idx===selDay ? '#fff' : '#0f172a') + '">' +
    d.s + '<br>' + d.num + '</div>').join('') + '</div>';
  h += '<div style="position:relative;border:1px ' +
    'solid #e2e8f0;border-radius:10px;max-height:58vh;' +
    'overflow-y:auto">';
  for (let hr = 0; hr < 24; hr++) {
    h += '<div style="display:grid;grid-template-' +
      'columns:34px repeat(' + cols.length + ',1fr);' +
      'height:34px;border-bottom:1px solid #f1f5f9">' +
      '<div style="font-size:9px;color:#64748b;padding:2px">' +
      String(hr).padStart(2,'0') + ':00</div>' +
      cols.map(d => '<div onclick="openForm(\'term\',' +
      'null,' + d.idx + ',' + hr + ')" style="border-' +
      'left:1px solid #f1f5f9"></div>').join('') + '</div>';
  }
  cols.forEach((d, ci) => {
    evs.filter(x => x.d === d.idx || x.iso === d.iso)
      .forEach(x => {
        const [sh, sm] = (x.s||'08:00').split(':').map(Number);
        const [eh, em] = (x.e||'09:00').split(':').map(Number);
        const y = sh * 34 + Math.round((sm/60)*34);
        const ht = Math.max(20, (eh*34+Math.round((em/60)*34))-y);
        const wp = 100 / cols.length;
        h += '<div onclick="event.stopPropagation();' +
          'openForm(\'term\',' + x.id + ')" style="' +
          'position:absolute;left:calc(34px + ' +
          (ci*wp) + '%);width:calc(' + wp + '% - 2px);' +
          'top:' + y + 'px;height:' + ht + 'px;' +
          'background:' + (x.c||'#eef2ff') + ';' +
          'border-left:3px solid ' + (x.b||'#4f46e5') +
          ';border-radius:4px;padding:1px 2px;font-size:9px;' +
          'overflow:hidden"><b>' + x.s + '</b> ' + x.t + '</div>';
      });
  });
  h += '</div></div>';
  view.innerHTML = h;
};
async function scanQrForEvent(inp) {
  if (!inp.files || !inp.files[0]) return;
  if ('BarcodeDetector' in window) {
    try {
      const bm = await createImageBitmap(inp.files[0]);
      const det = new BarcodeDetector({ formats: ['qr_code'] });
      const codes = await det.detect(bm);
      if (codes.length && codes[0].rawValue) {
        const raw = codes[0].rawValue;
        const sm = raw.match(/SUMMARY:(.*)/);
        const title = sm ? sm[1].trim() : raw.slice(0, 40);
        if (document.getElementById('fT')) fT.value = '📷 ' + title;
        if (document.getElementById('fN')) fN.value = raw;
        alert('✅ QR-Code erkannt & eingetragen!'); return;
      }
    } catch (e) {}
  }
  alert('ℹ️ Bitte QR-Code-Text manuell oder per Diktat einfügen.');
}
const _ofQr = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  _ofQr(kind, id, defD, defH);
  const fT = document.getElementById('fT');
  if (kind === 'term' && fT && !document.getElementById('qrLbl')) {
    fT.parentElement.insertAdjacentHTML('afterbegin',
      '<label id="qrLbl" class="btn" style="display:block;' +
      'text-align:center;background:#0f172a;margin-bottom:8px;' +
      'cursor:pointer">📷 QR-Code scannen (Termin übernehmen)' +
      '<input type="file" accept="image/*" capture="environment" ' +
      'style="display:none" onchange="scanQrForEvent(this)"></label>');
  }
};
window.ratGroup = 'kind';
window.recIdx = 0;
const appRecipes = [
  { t: '🍝 Rahm-Erbsen-Pasta (12 Min.)',
    z: '250g Pasta, 150g TK-Erbsen, 150g Frischkäse, Salz, Pfeffer',
    s: '1. Pasta & TK-Erbsen zusammen 10 Min. kochen.\n2. Kochwasser abgiessen, Frischkäse unterrühren, würzen.' },
  { t: '🌯 Familien-Knusper-Wraps (10 Min.)',
    z: '4 Wraps, Pouletstreifen/Hummus, Mais, Gurke, Reibkäse',
    s: '1. Zutaten in kleine Schälchen auf den Tisch stellen.\n2. Jedes Familienmitglied füllt & rollt seinen Wrap selbst.' },
  { t: '🍳 Rührei-Rösti-Pfanne (8 Min.)',
    z: '1 Packung Fertig-Rösti, 4 Eier, Schnittlauch, Cherrytomaten',
    s: '1. Rösti in der Pfanne goldbraun braten.\n2. Verquirlte Eier darübergiessen und 4 Min. stocken lassen.' }
];
const guideDb = [
  { g: 'kind', t: '🧒 ADHS Kind: Hausaufgaben-Start',
    d: 'Erst 20 Min. Bewegung & Snack nach der Schule, dann 15-Min.-Timer stellen.' },
  { g: 'kind', t: '🧒 ADHS Kind: Ruhiger Morgen ohne Druck',
    d: 'Kleider & Schulsack abends bereitstellen; morgens nur 1 klare Bitte gleichzeitig.' },
  { g: 'erw', t: '🧑 ADHS Erwachsene: Aufschieberitis stoppen',
    d: '5-Minuten-Regel: Aufgabe nur für 5 Min. starten – danach darf man aufhören.' },
  { g: 'erw', t: '🧑 ADHS Erwachsene: Reiz-Stopp am Abend',
    d: '15 Min. Kopfhörer/Stille nach der Arbeit, bevor der Familienabend startet.' },
  { g: 'all', t: '💛 Jesper Juul: Gleichwürdigkeit & persönliche Sprache',
    d: 'Statt «Du musst jetzt...» persönlich sprechen: «Ich möchte, dass wir jetzt starten.»' },
  { g: 'all', t: '💛 Jesper Juul: Kooperation statt Machtkampf',
    d: 'Kinder wollen kooperieren – bei Widerstand erst nachfragen, was gerade zu viel ist.' },
  { g: 'all', t: '🇨🇭 Elternratgeber Schweiz & Fachstellen',
    d: 'Elternnotruf CH: 0848 35 45 55 • Pro Juventute Elternberatung: 058 261 61 61 • ELPOS Schweiz (ADHS).' }
];
function openRecModal() {
  const r = appRecipes[recIdx % appRecipes.length];
  showBox(r.t, '<div class="ev"><b>🛒 Zutaten:</b><br>' + r.z +
    '</div><div class="ev" style="white-space:pre-line">' +
    '<b>👨‍🍳 Zubereitung:</b><br>' + r.s + '</div>');
}
vRatgeber = function(q) {
  q = q || '';
  const r = appRecipes[recIdx % appRecipes.length];
  const list = guideDb.filter(x => (x.g === 'all' || x.g === ratGroup) &&
    (x.t + x.d).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box"><h3>📚 ADHS- & Eltern-Ratgeber</h3>';
  h += '<div style="display:flex;gap:6px;margin:8px 0">';
  h += '<button class="btn" style="flex:1;opacity:' + (ratGroup==='kind'?1:0.55) +
    '" onclick="ratGroup=\'kind\';vRatgeber(\'\')">🧒 ADHS Kind</button>';
  h += '<button class="btn" style="flex:1;opacity:' + (ratGroup==='erw'?1:0.55) +
    '" onclick="ratGroup=\'erw\';vRatgeber(\'\')">🧑 ADHS Erwachsene</button></div>';
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" value="' + q +
    '" placeholder="🔍 Schnelle Hilfe suchen (Juul, Schlaf, Fokus...)" ' +
    'style="width:100%;padding:9px;margin-bottom:8px">';
  h += '<div class="ev" style="background:#fef3c7;border-color:#d97706">';
  h += '<b>🍽️ Rezept-Vorschlag: ' + r.t + '</b><br><small>' + r.z + '</small>';
  h += '<div style="display:flex;gap:6px;margin-top:6px">';
  h += '<button class="btn" style="flex:1;background:#16a34a" ' +
    'onclick="openRecModal()">📖 Rezept öffnen</button>';
  h += '<button class="btn" style="flex:1;background:#64748b" ' +
    'onclick="recIdx++;vRatgeber(\'\')">⏭ Passt nicht (Nächstes)</button></div></div>';
  h += '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">';
  h += '<button class="btn" onclick="openRecipe(\'bb\',ratQ.value)">🍰 Betty Bossi</button>';
  h += '<button class="btn" onclick="openRecipe(\'fb\',ratQ.value)">🥗 FOOBY</button>';
  h += '<button class="btn" onclick="openRecipe(\'jo\',ratQ.value)">👨‍🍳 Jamie Oliver</button>';
  h += '<button class="btn" onclick="openRecipe(\'mg\',ratQ.value)">🥕 Migros</button>';
  h += '<button class="btn" onclick="openRecipe(\'cp\',ratQ.value)">🛒 Coop</button></div>';
  h += list.map(x => '<div class="ev"><b>' + x.t + '</b><br><small>' + x.d + '</small></div>').join('');
  h += '<div style="display:flex;gap:6px;margin-top:6px">';
  h += '<a href="https://elternnotruf.ch" target="_blank" class="btn" style="flex:1;text-decoration:none">🇨🇭 Elternnotruf CH ↗</a>';
  h += '<a href="https://elpos.ch" target="_blank" class="btn" style="flex:1;text-decoration:none">🧠 ELPOS ADHS ↗</a></div></div>';
  view.innerHTML = h;
};
function setPal(bg, card, btn, mBg, mFg, mBd) {
  Object.assign(proCfg,
    { bg, card, btn, mBg, mFg, mBd });
  saveProCfg(); vHub();
}
function togHide(txt) {
  const i = proCfg.hidden.indexOf(txt);
  if (i >= 0) proCfg.hidden.splice(i, 1);
  else proCfg.hidden.push(txt);
  saveProCfg(); vHub();
}
function moveBtn(idx, dir) {
  const b = Array.from(
    pnl.querySelectorAll('button')
  ).map(x => x.textContent.trim());
  const to = idx + dir;
  if (to < 0 || to >= b.length) return;
  [b[idx], b[to]] = [b[to], b[idx]];
  proCfg.order = b; saveProCfg(); vHub();
}
const _pals = [
  ['Blau','#f1f5f9','#fff','#4f46e5','#f8fafc','#0f172a','#334155'],
  ['Grün','#ecfdf5','#fff','#059669','#f0fdf4','#064e3b','#047857'],
  ['Sand','#fefce8','#fffbeb','#d97706','#fef9c3','#451a03','#92400e'],
  ['Nacht','#0f172a','#1e293b','#38bdf8','#1e293b','#f8fafc','#64748b'],
  ['Gelb','#fff','#fef9c3','#000','#fef08a','#000','#000'],
  ['Violett','#f5f3ff','#fff','#7c3aed','#ede9fe','#2e1065','#5b21b6']
];
vHub = function() {
  const m = Array.from(
    pnl.querySelectorAll('button')
  ).map(b => b.textContent.trim());
  let h = '<div class="box"><h3>⚙️ Einstellungen</h3>';
  h += '<div style="display:grid;grid-template-' +
    'columns:repeat(3,1fr);gap:5px;margin:8px 0">';
  h += _pals.map(p => '<button class="btn" ' +
    'style="background:' + p[3] + ' !important;' +
    'font-size:11px" onclick="setPal(\'' +
    p[1] + '\',\'' + p[2] + '\',\'' + p[3] +
    '\',\'' + p[4] + '\',\'' + p[5] + '\',\'' +
    p[6] + '\')">' + p[0] + '</button>').join('');
  h += '</div><div style="display:flex;justify-' +
    'content:space-around;font-size:11px;margin:8px 0">' +
    '<div>Hintergrund<br><input type="color" value="' +
    proCfg.bg + '" onchange="proCfg.bg=this.value;' +
    'saveProCfg()"></div><div>Karten<br><input ' +
    'type="color" value="' + proCfg.card +
    '" onchange="proCfg.card=this.value;saveProCfg()">' +
    '</div><div>Buttons<br><input type="color" value="' +
    proCfg.btn + '" onchange="proCfg.btn=this.value;' +
    'saveProCfg()"></div></div>';
  h += '<div style="display:flex;justify-content:' +
    'space-between;align-items:center;margin:8px 0">' +
    '<b>Seitenfenster:</b><div><button class="btn" ' +
    'onclick="proCfg.side=\'left\';saveProCfg();' +
    'vHub()">◀ Links</button> <button class="btn" ' +
    'onclick="proCfg.side=\'right\';saveProCfg();' +
    'vHub()">Rechts ▶</button></div></div>';
  h += m.map((t, i) => {
    const hid = proCfg.hidden.includes(t);
    return '<div style="display:flex;justify-' +
      'content:space-between;padding:4px 0;border-top:' +
      '1px solid #f1f5f9;font-size:12px"><span>' + t +
      '</span><div><button class="btn" style="padding:' +
      '2px 5px" onclick="moveBtn(' + i + ',-1)">🔼' +
      '</button> <button class="btn" style="padding:' +
      '2px 5px" onclick="moveBtn(' + i + ',1)">🔽' +
      '</button> <button class="btn" style="padding:' +
      '2px 6px" onclick="togHide(' + JSON.stringify(t) +
      ')">' + (hid ? '➕' : '👁️') + '</button></div></div>';
  }).join('');
  if (proCfg.hidden.length) h += '<button class="btn" ' +
    'style="width:100%;margin-top:6px" onclick="' +
    'proCfg.hidden=[];saveProCfg();vHub()">' +
    '➕ Alle Buttons wiederholen</button>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">' +
    '<button class="btn" style="flex:1" onclick="' +
    'runAppSelfTest()">🧪 Test</button><button ' +
    'class="btn" style="flex:1" onclick="' +
    'checkPin()">🔒 Cockpit</button></div></div>';
  view.innerHTML = h;
};
vCal();
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('App sperren')) b.remove();
});
const _vhLock = vHub;
vHub = function() {
  _vhLock();
  const box = view.querySelector('.box');
  if (!box) return;
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.style.cssText = 'width:100%;margin-top:8px;background:#e11d48 !important';
  btn.textContent = '🔒 App jetzt sperren';
  btn.onclick = lockApp;
  box.appendChild(btn);
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('einladen')) b.remove();
});
const topR = document.querySelector('#top > div:last-child');
if (topR && !document.getElementById('topShareBtn')) {
  const sb = document.createElement('button');
  sb.id = 'topShareBtn';
  sb.title = 'Familie & Freunde einladen';
  sb.style.cssText = 'font-size:18px;background:none;border:none;cursor:pointer';
  sb.textContent = '📤';
  sb.onclick = copyInvite;
  topR.insertBefore(sb, topR.firstChild);
}
function moveDock(i, dir) {
  const btns = Array.from(dock.querySelectorAll('button'));
  const to = i + dir;
  if (to < 0 || to >= btns.length) return;
  if (dir < 0) dock.insertBefore(btns[i], btns[to]);
  else dock.insertBefore(btns[to], btns[i]);
  localStorage.setItem('fa_dock', Array.from(dock.querySelectorAll('button')).map(b => b.innerHTML).join('||'));
  vHub();
}
const savedDock = localStorage.getItem('fa_dock');
if (savedDock) savedDock.split('||').forEach((html, i) => {
  const b = dock.querySelectorAll('button')[i];
  if (b) b.innerHTML = html;
});
const _vhDock = vHub;
vHub = function() {
  _vhDock();
  const box = view.querySelector('.box');
  if (!box) return;
  const dBtns = Array.from(dock.querySelectorAll('button')).map(b => b.textContent.replace(/\s+/g,' ').trim());
  let s = '<div style="margin-top:10px;border-top:1px solid #e2e8f0;padding-top:8px"><b>📱 Untere Leiste (Dock) sortieren:</b>';
  s += dBtns.map((t, i) => '<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12px"><span>' + t + '</span><div><button class="btn" style="padding:2px 6px" onclick="moveDock(' + i + ',-1)">◀</button> <button class="btn" style="padding:2px 6px" onclick="moveDock(' + i + ',1)">▶</button></div></div>').join('') + '</div>';
  box.insertAdjacentHTML('beforeend', s);
};
window.ratTab = 'adhs';
vRatgeber = function(q) {
  q = q || '';
  const r = appRecipes[recIdx % appRecipes.length];
  let h = '<div class="box"><h3>📚 Ratgeber & Schnelle Hilfe</h3>';
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" value="' + q +
    '" placeholder="🔍 Schnelle Hilfe suchen..." style="width:100%;padding:9px;margin:8px 0">';
  h += '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:10px">';
  const tabs = [['adhs','🧠 ADHS'],['juul','💛 Eltern'],['cook','🍳 Küche'],['watch','⌚ Uhr']];
  h += tabs.map(([id, lbl]) => '<button class="btn" style="padding:6px 2px;font-size:11px;opacity:' +
    (ratTab===id||q ? 1 : 0.55) + '" onclick="ratTab=\'' + id + '\';vRatgeber(\'\')">' + lbl + '</button>').join('');
  h += '</div>';
  if (ratTab === 'adhs' || q) {
    h += '<div style="display:flex;gap:6px;margin-bottom:8px">';
    h += '<button class="btn" style="flex:1;opacity:' + (ratGroup==='kind'?1:0.55) + '" onclick="ratGroup=\'kind\';vRatgeber(\'\')">🧒 ADHS Kind</button>';
    h += '<button class="btn" style="flex:1;opacity:' + (ratGroup==='erw'?1:0.55) + '" onclick="ratGroup=\'erw\';vRatgeber(\'\')">🧑 ADHS Erwachsene</button></div>';
    h += guideDb.filter(x => (x.g === ratGroup || q) && (x.t + x.d).toLowerCase().includes(q.toLowerCase()))
      .map(x => '<div class="ev"><b>' + x.t + '</b><br><small>' + x.d + '</small></div>').join('');
  }
  if (ratTab === 'juul' || q) {
    h += guideDb.filter(x => x.g === 'all' && (x.t + x.d).toLowerCase().includes(q.toLowerCase()))
      .map(x => '<div class="ev" style="border-color:#d97706"><b>' + x.t + '</b><br><small>' + x.d + '</small></div>').join('');
    h += '<div style="display:flex;gap:6px;margin-top:6px"><a href="https://elternnotruf.ch" target="_blank" class="btn" style="flex:1;text-decoration:none">🇨🇭 Elternnotruf ↗</a>';
    h += '<a href="https://elpos.ch" target="_blank" class="btn" style="flex:1;text-decoration:none">🧠 ELPOS CH ↗</a></div>';
  }
  if (ratTab === 'cook' || q) {
    h += '<div class="ev" style="background:#fef3c7;border-color:#d97706"><b>🍽️ ' + r.t + '</b><br><small>' + r.z + '</small>';
    h += '<div style="display:flex;gap:6px;margin-top:6px"><button class="btn" style="flex:1" onclick="openRecModal()">📖 Öffnen</button>';
    h += '<button class="btn" style="flex:1;background:#64748b !important" onclick="recIdx++;vRatgeber(\'\')">⏭ Nächstes</button></div></div>';
    h += '<div style="display:flex;gap:5px;flex-wrap:wrap">' + [['bb','🍰 Betty Bossi'],['fb','🥗 FOOBY'],['jo','👨‍🍳 Jamie Oliver'],['mg','🥕 Migros'],['cp','🛒 Coop']]
      .map(([k, l]) => '<button class="btn" onclick="openRecipe(\'' + k + '\',ratQ.value)">' + l + '</button>').join('') + '</div>';
  }
  if (ratTab === 'watch') {
    h += '<div class="ev" style="background:#0f172a;color:#fff"><b>⌚ Smartwatch:</b> ❤️ ' + watchDat.puls + ' bpm • 👟 ' + watchDat.steps + ' • ⚡ ' + watchDat.stress;
    h += '<button class="btn" style="width:100%;margin-top:6px" onclick="editWatch()">✎ Uhr-Werte anpassen</button></div>';
    h += '<div class="ev"><b>💧 Wasser heute:</b> ' + hDat.water + ' Gläser <button class="btn" style="padding:3px 8px;margin-left:6px" onclick="addH2o()">+1 💧</button></div>';
  }
  h += '</div>';
  view.innerHTML = h;
};
