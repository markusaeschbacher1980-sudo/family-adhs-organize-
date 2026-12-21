const OCR_CDN = 'https://jsdelivr.net';
function setOcrEndPreset(days, weekly) {
  const cb = document.getElementById('ocrWeekly');
  const inp = document.getElementById('ocrEnd');
  if (cb) cb.checked = weekly;
  if (inp && days > 0) {
    inp.value = new Date(Date.now() + days * 86400000).toISOString().split('T')[0];
  }
}
function parseTimetableLines(raw) {
  const dayMap = { mo:0, montag:0, di:1, dienstag:1, mi:2, mittwoch:2, do:3, donnerstag:3, fr:4, freitag:4, sa:5, samstag:5, so:6, sonntag:6 };
  const dayNames = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  let curDay = null;
  const items = [];
  raw.split('\n').map(l => l.trim()).filter(l => l.length > 1).forEach(line => {
    const low = line.toLowerCase();
    const wm = low.match(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/);
    if (wm && dayMap[wm[1]] !== undefined) curDay = dayMap[wm[1]];
    const tm = line.match(/(\d{1,2})[:.](\d{2})(?:\s*[-–bis]+\s*(\d{1,2})[:.](\d{2}))?/);
    if (!tm && wm && line.length < 15) return;
    const sH = tm ? tm[1].padStart(2,'0') : '08';
    const sM = tm ? tm[2] : '00';
    const eH = (tm && tm[3]) ? tm[3].padStart(2,'0') : String((Number(sH) + 1) % 24).padStart(2,'0');
    const eM = (tm && tm[4]) ? tm[4] : sM;
    let subj = line.replace(/(\d{1,2})[:.](\d{2})(?:\s*[-–bis]+\s*(\d{1,2})[:.](\d{2}))?/g, '')
      .replace(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/gi, '')
      .replace(/^[\s\-:|–]+|[\s\-:|–]+$/g, '').trim();
    if (!subj && tm) subj = 'Schulstunde';
    if (subj.length >= 2) {
      const d = curDay !== null ? curDay : 0;
      items.push({ d, dayLbl: dayNames[d], s: sH + ':' + sM, e: eH + ':' + eM, t: subj });
    }
  });
  return items;
}
window.parsedSlots = [];
async function scanSchoolImage(file) {
  if (!file) return;
  showBox('📸 Stundenplan wird gelesen...', '<div class="ev">⏳ Lese Tage, Uhrzeiten & Fächer aus dem Foto...</div>');
  try {
    if (!window.Tesseract) {
      await new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'https://jsdelivr.net';
        s.onload = res; s.onerror = rej;
        document.head.appendChild(s);
      });
    }
    const res = await Tesseract.recognize(file, 'deu');
    const txt = (res && res.data && res.data.text) ? res.data.text.trim() : '';
    window.parsedSlots = parseTimetableLines(txt);
    const defEnd = new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0];
    const prev = parsedSlots.length ?
      parsedSlots.map(x => '• <b>' + x.dayLbl + ' ' + x.s + '–' + x.e + ':</b> ' + x.t).join('<br>') :
      '<i>Keine festen Zeiten erkannt – bitte Text unten kurz prüfen:</i>';
    let h = '<div class="ev" style="max-height:130px;overflow-y:auto;font-size:12px"><b>📋 Erkannte Stunden-Aufteilung (' + parsedSlots.length + '):</b><br>' + prev + '</div>';
    h += '<details style="margin:6px 0;font-size:12px"><summary>✎ Erkannten Rohtext bearbeiten</summary>' +
      '<textarea id="ocrRawEdit" rows="4" oninput="window.parsedSlots=parseTimetableLines(this.value)" style="width:100%;margin-top:4px;padding:6px;border-radius:8px;border:1px solid #cbd5e1">' + txt + '</textarea></details>';
    h += '<div class="ev" style="background:#fef3c7;border-color:#d97706;margin:6px 0">' +
      '<b>❓ Bis zu welchem Enddatum gilt der Stundenplan?</b>' +
      '<div style="display:flex;gap:5px;margin:6px 0">' +
      '<button type="button" class="btn" style="flex:1;font-size:11px;padding:6px 4px" onclick="setOcrEndPreset(0,false)">1× Woche</button>' +
      '<button type="button" class="btn" style="flex:1;font-size:11px;padding:6px 4px" onclick="setOcrEndPreset(42,true)">6 Wochen</button>' +
      '<button type="button" class="btn" style="flex:1;font-size:11px;padding:6px 4px" onclick="setOcrEndPreset(180,true)">Schuljahr</button></div>' +
      '<div style="display:flex;gap:6px;align-items:center;font-size:12px">' +
      '<label><input type="checkbox" id="ocrWeekly" checked> 🔁 Wöchentlich bis:</label>' +
      '<input type="date" id="ocrEnd" value="' + defEnd + '" style="flex:1;padding:5px;border-radius:6px;border:1px solid #cbd5e1"></div></div>';
    h += '<button type="button" class="btn" style="width:100%;background:#16a34a !important" onclick="commitTimetableToCal()">📅 Alle Stunden in Kalender eintragen</button>';
    showBox('🏫 Stundenplan-Import', h);
  } catch (e) {
    showBox('⚠️ Fehler beim Lesen', '<div class="ev">Foto konnte nicht gelesen werden. Bitte scharfes Foto bei gutem Licht wählen.</div>');
  }
}
function commitTimetableToCal() {
  if (!parsedSlots.length) { alert('Keine Einträge erkannt.'); return; }
  const weekly = document.getElementById('ocrWeekly')?.checked;
  let endStr = document.getElementById('ocrEnd')?.value || '';
  if (weekly) {
    const ask = prompt('📅 Enddatum für den Stundenplan bestätigen (JJJJ-MM-TT):', endStr);
    if (ask === null) return;
    endStr = ask.trim();
  }
  const endDt = endStr ? new Date(endStr + 'T23:59:59') : null;
  const wk = getWeek();
  let added = 0;
  parsedSlots.forEach(item => {
    const baseIso = (wk.days && wk.days[item.d]) ? wk.days[item.d].iso : new Date().toISOString().split('T')[0];
    let cur = new Date(baseIso + 'T12:00:00');
    let loops = 0;
    while (loops < 60) {
      evs.push({
        id: Date.now() + (++added),
        t: '🏫 ' + item.t,
        d: item.d,
        iso: cur.toISOString().split('T')[0],
        s: item.s, e: item.e,
        c: '#e0f2fe', b: '#0284c7',
        n: 'Stundenplan (' + item.dayLbl + ' ' + item.s + '–' + item.e + ')'
      });
      if (!weekly || !endDt) break;
      cur.setDate(cur.getDate() + 7);
      if (cur > endDt) break;
      loops++;
    }
  });
  saveEv();
  if (typeof pushFamilyCloud === 'function') pushFamilyCloud();
  closeBox();
  alert('✅ ' + added + ' Schulstunden wurden auf die richtigen Tage & Zeiten im Kalender verteilt!');
  vCal();
}
const _ofTimetable = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  _ofTimetable(kind, id, defD, defH);
  const body = document.getElementById('boxBody');
  if (!body || kind !== 'term' || document.getElementById('calOcrBtn')) return;
  const btn = '<label id="calOcrBtn" class="btn" style="display:block;text-align:center;margin-bottom:8px;cursor:pointer">' +
    '📸 Stundenplan einscannen (Auto-Aufteilung)<input type="file" accept="image/*" style="display:none" ' +
    'onchange="if(this.files&&this.files[0])scanSchoolImage(this.files[0])"></label>';
  body.insertAdjacentHTML('afterbegin', btn);
};
window.addEventListener('DOMContentLoaded', function() {
  if (typeof closeDrw === 'function') closeDrw();
  if (typeof vCal === 'function') vCal();
});
window.addEventListener('DOMContentLoaded', function() {
  if (typeof closeDrw === 'function') closeDrw();
  if (typeof vCal === 'function') vCal();
});
setTimeout(function() {
  if (typeof closeDrw === 'function') closeDrw();
  if (typeof vCal === 'function') vCal();
}, 150);
