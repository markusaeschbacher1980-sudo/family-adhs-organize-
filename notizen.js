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
