function paintNow() {
  let st = document.getElementById('liveTheme');
  if (!st) {
    st = document.createElement('style');
    st.id = 'liveTheme';
    document.head.appendChild(st);
  }
  const bFg = proCfg.btn === '#ffffff' ?
    '#0f172a' : '#ffffff';
  const bBd = proCfg.btn === '#ffffff' ?
    '1.5px solid #334155' : 'none';
  st.textContent =
    'html,body,#view,.main{background:' +
    proCfg.bg + ' !important;}' +
    '.box,#top,#dock{background:' +
    proCfg.card + ' !important;}' +
    '.btn:not([data-pal]),#fab{background:' +
    proCfg.btn + ' !important;color:' + bFg +
    ' !important;border:' + bBd + ' !important;}' +
    '#pnl button{background:' + proCfg.mBg +
    ' !important;color:' + proCfg.mFg +
    ' !important;border-color:' + proCfg.mBd +
    ' !important;}';
}
function pickOne(key, col) {
  proCfg[key] = col;
  if (key === 'btn') proCfg.mBd = col;
  if (key === 'card') proCfg.mBg = col;
  localStorage.setItem('fa_procfg',
    JSON.stringify(proCfg));
  paintNow();
}
setPal = function(bg, card, btn, mBg, mFg, mBd) {
  Object.assign(proCfg,
    { bg, card, btn, mBg, mFg, mBd });
  localStorage.setItem('fa_procfg',
    JSON.stringify(proCfg));
  paintNow();
};
function mkPalRow(lbl, key, arr) {
  let s = '<div style="margin:6px 0">' +
    '<b style="font-size:12px">' + lbl +
    ':</b><div style="display:flex;' +
    'gap:5px;margin-top:4px">';
  arr.forEach(c => {
    s += '<button data-pal="1" ' +
      'onclick="pickOne(\'' + key +
      '\',\'' + c + '\')" style="' +
      'flex:1;height:28px;border-radius:' +
      '8px;border:1.5px solid #64748b;' +
      'background:' + c + '"></button>';
  });
  return s + '</div></div>';
}
const _vhP = vHub;
vHub = function() {
  _vhP();
  const ins = view.querySelectorAll(
    'input[type="color"]'
  );
  if (ins.length)
    ins[0].parentElement.parentElement.remove();
  const c1 = ['#ffffff','#f1f5f9','#e0f2fe',
    '#dcfce7','#fef9c3','#fae8ff','#0f172a'];
  const c2 = ['#ffffff','#f8fafc','#fffbeb',
    '#f0fdf4','#eff6ff','#1e293b'];
  const c3 = ['#ffffff','#4f46e5','#0284c7',
    '#16a34a','#d97706','#e11d48','#0f172a'];
  const h3 = view.querySelector('h3');
  if (h3) h3.insertAdjacentHTML('afterend',
    mkPalRow('Hintergrund','bg',c1) +
    mkPalRow('Karten','card',c2) +
    mkPalRow('Buttons','btn',c3)
  );
};
paintNow();
const _vpScan = vPutz;
vPutz = function() {
  _vpScan();
  const lbl = view.querySelector('label.btn');
  if (!lbl) return;
  lbl.innerHTML = '📷 Plan einscannen<input type="file" ' +
    'accept="image/*,.pdf" capture="environment" ' +
    'style="display:none" onchange="readPutzDoc(this)">';
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (/Erinnerung|Notizen/.test(b.textContent)) {
    b.textContent = '⏰ Erinnerungen & Notizen';
    b.onclick = () => {
      closeDrw();
      if (typeof openRemAndNotes === 'function')
        openRemAndNotes();
      else vRem();
    };
  }
});
