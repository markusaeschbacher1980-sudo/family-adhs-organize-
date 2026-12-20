let nList = JSON.parse(
  localStorage.getItem('fa_notes') || '[]'
);
function saveN() {
  localStorage.setItem('fa_notes',
    JSON.stringify(nList));
}
function delN(i) {
  nList.splice(i, 1); saveN(); vRem();
}
function saveNModal(idx) {
  const t = fNtT.value.trim();
  const b = fNtB.value.trim();
  if (!t && !b) return;
  const o = { t: t || 'Notiz', b,
    d: new Date().toLocaleDateString('de-CH') };
  if (idx !== null) nList[idx] = o;
  else nList.unshift(o);
  saveN(); closeBox(); vRem();
}
function openNForm(idx) {
  const n = idx !== null ? nList[idx] :
    { t: '', b: '' };
  let h = '<div style="display:flex;gap:4px;' +
    'margin-bottom:8px"><input id="fNtT" ' +
    'value="' + n.t + '" placeholder="Titel" ' +
    'style="flex:1;padding:8px"><button ' +
    'type="button" class="btn" onclick="' +
    'startVoice(\'fNtT\',this)">🎤</button>' +
    '</div><textarea id="fNtB" rows="3" ' +
    'placeholder="Notiz..." style="width:' +
    '100%;padding:8px;margin-bottom:8px">' +
    n.b + '</textarea><button class="btn" ' +
    'style="width:100%" onclick="saveNModal(' +
    (idx !== null ? idx : 'null') + ')">' +
    '✓ Speichern</button>';
  showBox('📝 Notiz', h);
}
const _remBase = vRem;
vRem = function() {
  _remBase();
  const bx = view.querySelector('.box');
  if (!bx) return;
  let h = '<hr style="margin:12px 0"><div ' +
    'style="display:flex;justify-content:' +
    'space-between;margin-bottom:6px">' +
    '<h3>📝 Notizen</h3><button class="btn" ' +
    'onclick="openNForm(null)">+ Notiz' +
    '</button></div>' + nList.map((n, i) =>
    '<div class="ev"><b>' + n.t + '</b> ' +
    '<small>(' + n.d + ')</small><br>' + n.b +
    '<div style="text-align:right"><button ' +
    'class="btn" style="padding:2px 6px" ' +
    'onclick="openNForm(' + i + ')">✎</button>' +
    ' <button class="btn" style="padding:2px ' +
    '6px;background:#e11d48" onclick="delN(' +
    i + ')">🗑️</button></div></div>').join('');
  bx.insertAdjacentHTML('beforeend', h);
};
function openRemAndNotes() {
  _remBase();
  const bx = view.querySelector('.box');
  if (!bx) return;
  let h = '<hr style="margin:12px 0"><div ' +
    'style="display:flex;justify-content:' +
    'space-between;margin-bottom:6px">' +
    '<h3>📝 Notizen</h3><button class="btn" ' +
    'onclick="openNForm(null)">+ Notiz' +
    '</button></div>' + nList.map((n, i) =>
    '<div class="ev"><b>' + n.t + '</b> ' +
    '<small>(' + n.d + ')</small><br>' + n.b +
    '<div style="text-align:right"><button ' +
    'class="btn" style="padding:2px 6px" ' +
    'onclick="openNForm(' + i + ')">✎</button>' +
    ' <button class="btn" style="padding:2px ' +
    '6px;background:#e11d48" onclick="delN(' +
    i + ')">🗑️</button></div></div>').join('');
  bx.insertAdjacentHTML('beforeend', h);
}
vRem = openRemAndNotes;
Array.from(pnl.querySelectorAll('button')).forEach(b=>{if(b.textContent.includes('Erinnerung'))b.textContent='⏰ Erinnerungen & Notizen';});
let dCfg = JSON.parse(
  localStorage.getItem('fa_dcfg') || 'null'
) || {
  h: 34, fs: 13, bg: '#f8fafc',
  fg: '#0f172a', bd: '#334155', bw: 1.5
};
function applyDesign() {
  let st = document.getElementById('usrCss');
  if (!st) {
    st = document.createElement('style');
    st.id = 'usrCss';
    document.head.appendChild(st);
  }
  st.textContent = '#pnl button{min-height:' +
    dCfg.h + 'px;font-size:' + dCfg.fs +
    'px;background:' + dCfg.bg + ';color:' +
    dCfg.fg + ';border:' + dCfg.bw +
    'px solid ' + dCfg.bd + ';}';
  localStorage.setItem('fa_dcfg',
    JSON.stringify(dCfg));
}
function openDesignBox() {
  let h = '<label style="font-size:12px;' +
    'font-weight:700">📏 Button-Höhe (' +
    dCfg.h + 'px):</label><input type="range" ' +
    'min="28" max="50" value="' + dCfg.h +
    '" oninput="dCfg.h=this.value;applyDesign()" ' +
    'style="width:100%;margin:4px 0 8px">';
  h += '<label style="font-size:12px;' +
    'font-weight:700">✏️ Rand-Dicke (' +
    dCfg.bw + 'px):</label><input type="range" ' +
    'min="1" max="4" step="0.5" value="' +
    dCfg.bw + '" oninput="dCfg.bw=this.value;' +
    'applyDesign()" style="width:100%;' +
    'margin:4px 0 8px">';
  h += '<div style="display:flex;gap:8px;' +
    'justify-content:space-around;margin:8px 0">' +
    '<div><small>Hintergrund</small><br><input ' +
    'type="color" value="' + dCfg.bg +
    '" oninput="dCfg.bg=this.value;applyDesign()">' +
    '</div><div><small>Schrift</small><br><input ' +
    'type="color" value="' + dCfg.fg +
    '" oninput="dCfg.fg=this.value;applyDesign()">' +
    '</div><div><small>Rand</small><br><input ' +
    'type="color" value="' + dCfg.bd +
    '" oninput="dCfg.bd=this.value;applyDesign()">' +
    '</div></div><div style="display:flex;' +
    'gap:6px;margin-top:8px"><button class="btn" ' +
    'style="flex:1;background:#0f172a;color:#fff" ' +
    'onclick="dCfg={h:42,fs:15,bg:\'#fef08a\',' +
    'fg:\'#000000\',bd:\'#000000\',bw:2.5};' +
    'applyDesign();openDesignBox()">👁️ Sehhilfe' +
    '</button><button class="btn" style="flex:1;' +
    'background:#64748b" onclick="localStorage' +
    '.removeItem(\'fa_dcfg\');location.reload()">' +
    '↺ Standard</button></div>';
  showBox('🎨 Darstellung & Sehhilfe', h);
}
applyDesign();
const bDes = document.createElement('button');
bDes.textContent = '🎨 Darstellung & Sehhilfe';
bDes.onclick = () => { closeDrw(); openDesignBox(); };
pnl.insertBefore(bDes, pnl.lastElementChild);
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('Darstellung')) b.remove();
  if (b.textContent.includes('Info, Handbuch')) b.textContent = '⚙️ Einstellungen';
});
const _vhSet = vHub;
vHub = function() {
  _vhSet();
  const box = view.querySelector('.box');
  if (!box) return;
  const h3 = box.querySelector('h3');
  if (h3) h3.textContent = '⚙️ Einstellungen, Handbuch & Datenschutz';
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.style.cssText = 'width:100%;margin:8px 0;background:#0284c7';
  btn.textContent = '🎨 Darstellung, Farben & Sehhilfe anpassen';
  btn.onclick = openDesignBox;
  h3.insertAdjacentElement('afterend', btn);
};
vHub = function() {
  const l = getGuideSteps(), c = l[gIdx] || l[0];
  let st = [1,2,3,4,5].map(n =>
    '<button onclick="selSt=' + n + ';vHub()" ' +
    'style="font-size:22px;background:none;' +
    'border:none">⭐</button>').join('');
  let h = '<div class="box"><h3>⚙️ Einstellungen</h3>';
  h += '<button class="btn" style="width:100%;' +
    'margin:6px 0;background:#0284c7" ' +
    'onclick="openDesignBox()">' +
    '🎨 Darstellung, Farben & Sehhilfe</button>';
  h += '<div style="display:flex;gap:6px;margin:6px 0">';
  h += '<button class="btn" style="flex:1;' +
    'background:#334155" onclick="runAppSelfTest()">' +
    '🧪 Systemtest</button>';
  h += '<button class="btn" style="flex:1;' +
    'background:#4f46e5" onclick="runManualUpdate()">' +
    '🔄 Update (v' + UPDATE_INFO.ver + ')</button></div>';
  h += '<details class="ev" style="background:#0f172a;' +
    'color:#fff;margin:6px 0" open><summary ' +
    'style="cursor:pointer;font-weight:700">' +
    '🎬 Handbuch & Rundgang (' + (gIdx+1) +
    '/' + l.length + ')</summary><div style="' +
    'text-align:center;margin-top:8px">' +
    '<div style="font-size:26px">' + c.ico + '</div>' +
    '<b>' + c.t + '</b><p style="font-size:12px;' +
    'margin:4px 0">' + c.d + '</p>' +
    '<button class="btn" style="background:#334155" ' +
    'onclick="stepGuide(gIdx-1);vHub()">⏮</button> ' +
    '<button class="btn" style="background:#16a34a" ' +
    'onclick="togGuide();vHub()">' +
    (gPlay ? '⏸' : '▶ Tour') + '</button> ' +
    '<button class="btn" style="background:#334155" ' +
    'onclick="stepGuide(gIdx+1);vHub()">⏭</button>' +
    '</div></details>';
  h += '<details class="ev" style="margin:6px 0">' +
    '<summary style="cursor:pointer;font-weight:700">' +
    '⭐ App bewerten (' + selSt + '/5)</summary>' +
    '<div style="margin-top:6px">' + st +
    '<textarea id="revTxt" rows="2" ' +
    'placeholder="Feedback an Markus..." ' +
    'style="width:100%;padding:6px;margin:4px 0">' +
    '</textarea><button class="btn" style="width:100%" ' +
    'onclick="subRev();vHub()">✓ Senden</button>' +
    '</div></details>';
  h += '<div class="ev" style="background:#f8fafc;' +
    'margin:6px 0"><b>🛡️ Datenschutz & Backup:</b><br>' +
    '<div style="display:flex;gap:6px;margin-top:6px">' +
    '<button class="btn" style="flex:1;' +
    'background:#0284c7" onclick="exportBak()">' +
    '💾 Backup</button><button class="btn" ' +
    'style="flex:1;background:#e11d48" ' +
    'onclick="resetAllData()">🗑️ Löschen</button>' +
    '</div></div><div style="display:flex;' +
    'justify-content:space-between;margin-top:8px">' +
    '<small>© 2026 Markus Aeschbacher</small>' +
    '<button onclick="checkPin()" style="background:' +
    'none;border:none;font-size:11px;color:#64748b">' +
    '🔒 Urheber-Cockpit</button></div></div>';
  view.innerHTML = h;
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (/Info|Handbuch|Datenschutz|Einstellungen/.test(b.textContent)) b.remove();
});
const bSet = document.createElement('button');
bSet.textContent = '⚙️ Einstellungen';
bSet.onclick = () => { closeDrw(); vHub(); };
pnl.appendChild(bSet);
vCal();
calMode = 'week';
const _calFix = vCal;
vCal = function() {
  _calFix();
  const box = view.querySelectorAll('.box')[1] || view.querySelector('.box');
  if (!box) return;
  const cols = box.querySelectorAll('[style*="grid-template-columns"]');
  cols.forEach(c => {
    if (calMode === 'week' && c.children.length >= 7) {
      c.style.gridTemplateColumns = '38px repeat(7, 1fr)';
    }
  });
};
vCal();
