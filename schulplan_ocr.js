function setOcrEndPreset(days, weekly) {
  const cb = document.getElementById('ocrWeekly');
  const inp = document.getElementById('ocrEnd');
  if (cb) cb.checked = weekly;
  if (inp && days > 0) {
    inp.value = new Date(Date.now() + days * 86400000).toISOString().split('T')[0];
  }
}
async function scanSchoolImage(file) {
  if (!file) return;
  const st = document.getElementById('ocrStatus');
  if (st) st.innerHTML = '⏳ Lese Stundenplan / Schulbrief aus dem Foto...';
  try {
    if (!window.Tesseract) {
      if (st) st.innerHTML = '⚠️ Texterkennung lädt noch – bitte 3 Sek. warten & erneut wählen.';
      return;
    }
    const res = await Tesseract.recognize(file, 'deu');
    const txt = (res && res.data && res.data.text) ? res.data.text.trim() : '';
    const defEnd = new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0];
    if (st) {
      st.innerHTML = '<b>✅ Erkannter Schulplan (bei Bedarf anpassen):</b>' +
        '<textarea id="ocrResultTxt" rows="4" style="width:100%;margin:6px 0;padding:6px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px">' +
        txt + '</textarea>' +
        '<div class="ev" style="background:#fef3c7;border-color:#d97706;margin:6px 0">' +
        '<b>❓ Bis zu welchem Enddatum gilt der Plan?</b>' +
        '<div style="display:flex;gap:5px;margin:6px 0">' +
        '<button type="button" class="btn" style="flex:1;font-size:11px;padding:6px 4px" onclick="setOcrEndPreset(0,false)">1× Einmalig</button>' +
        '<button type="button" class="btn" style="flex:1;font-size:11px;padding:6px 4px" onclick="setOcrEndPreset(42,true)">6 Wochen</button>' +
        '<button type="button" class="btn" style="flex:1;font-size:11px;padding:6px 4px" onclick="setOcrEndPreset(180,true)">Schuljahr</button></div>' +
        '<div style="display:flex;gap:6px;align-items:center;font-size:12px">' +
        '<label><input type="checkbox" id="ocrWeekly" checked> 🔁 Wöchentlich bis:</label>' +
        '<input type="date" id="ocrEnd" value="' + defEnd + '" style="flex:1;padding:5px;border-radius:6px;border:1px solid #cbd5e1"></div></div>' +
        '<button type="button" class="btn" style="width:100%;background:#16a34a !important" onclick="importOcrLinesToCal()">📅 Jetzt in den Kalender eintragen</button>';
    }
  } catch (e) {
    if (st) st.innerHTML = '⚠️ Foto konnte nicht gelesen werden. Bitte deutliches Foto wählen.';
  }
}
function importOcrLinesToCal() {
  const el = document.getElementById('ocrResultTxt');
  if (!el || !el.value.trim()) return;
  let weekly = document.getElementById('ocrWeekly')?.checked;
  let endStr = document.getElementById('ocrEnd')?.value || '';
  if (weekly) {
    const ask = prompt('📅 Bitte Enddatum für die Wiederholung bestätigen oder anpassen (JJJJ-MM-TT):', endStr);
    if (ask === null) return;
    endStr = ask.trim();
  }
  const endDt = endStr ? new Date(endStr + 'T23:59:59') : null;
  const dayMap = { mo: 0, montag: 0, di: 1, dienstag: 1, mi: 2, mittwoch: 2, do: 3, donnerstag: 3, fr: 4, freitag: 4, sa: 5, samstag: 5, so: 6, sonntag: 6 };
  const lines = el.value.split('\n').map(l => l.trim()).filter(l => l.length > 2);
  let added = 0;
  const wk = getWeek();
  lines.forEach(line => {
    const dm = line.match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);
    const wm = line.toLowerCase().match(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/);
    const tm = line.match(/(\d{1,2})[:.](\d{2})(?:\s*[-–]\s*(\d{1,2})[:.](\d{2}))?/);
    let iso = new Date().toISOString().split('T')[0];
    let dIdx = wk.todayIdx;
    if (dm) {
      const y = dm[3].length === 2 ? '20' + dm[3] : dm[3];
      iso = y + '-' + dm[2].padStart(2,'0') + '-' + dm[1].padStart(2,'0');
      const dt = new Date(iso + 'T12:00:00');
      if (!isNaN(dt)) dIdx = (dt.getDay() + 6) % 7;
    } else if (wm && dayMap[wm[1]] !== undefined) {
      dIdx = dayMap[wm[1]];
      if (wk.days && wk.days[dIdx]) iso = wk.days[dIdx].iso;
    }
    const sTime = tm ? tm[1].padStart(2,'0') + ':' + tm[2] : '08:00';
    const eTime = (tm && tm[3]) ? tm[3].padStart(2,'0') + ':' + tm[4] :
      String((Number(sTime.split(':')[0]) + 1) % 24).padStart(2,'0') + ':' + sTime.split(':')[1];
    let cur = new Date(iso + 'T12:00:00');
    let loops = 0;
    while (loops < 60) {
      const curIso = cur.toISOString().split('T')[0];
      evs.push({
        id: Date.now() + (++added),
        t: '🏫 ' + line.slice(0, 42),
        d: (cur.getDay() + 6) % 7,
        iso: curIso,
        s: sTime, e: eTime,
        c: '#e0f2fe', b: '#0284c7', n: line
      });
      if (!weekly || !endDt) break;
      cur.setDate(cur.getDate() + 7);
      if (cur > endDt) break;
      loops++;
    }
  });
  saveEv();
  if (typeof pushFamilyCloud === 'function') pushFamilyCloud();
  alert('✅ ' + added + ' Schulplan-Termine wurden direkt in den Kalender eingetragen!');
  vCal();
}
document.addEventListener('change', function(e) {
  const inp = e.target;
  if (inp && inp.type === 'file' && inp.files && inp.files[0]) {
    const inSchool = view && /Schule|Ferien|Stundenplan/.test(view.textContent || '');
    if (inSchool) {
      let box = document.getElementById('ocrStatus');
      if (!box) {
        box = document.createElement('div');
        box.id = 'ocrStatus';
        box.className = 'ev';
        box.style.marginTop = '8px';
        inp.closest('.box')?.appendChild(box);
      }
      scanSchoolImage(inp.files[0]);
    }
  }
}, true);
const _ofCamCal = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  _ofCamCal(kind, id, defD, defH);
  const body = document.getElementById('boxBody');
  if (!body || kind !== 'term' || document.getElementById('calOcrBtn')) return;
  const btn = '<label id="calOcrBtn" class="btn" style="display:block;text-align:center;margin-bottom:8px;cursor:pointer">' +
    '📸 Schulplan / Foto einlesen (OCR)<input type="file" accept="image/*" style="display:none" ' +
    'onchange="if(this.files&&this.files[0])scanSchoolImage(this.files[0])"></label>';
  body.insertAdjacentHTML('afterbegin', btn);
};
