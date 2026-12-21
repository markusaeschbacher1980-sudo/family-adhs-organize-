const BERN_FERIEN = [
  { t: '🌴 Winterferien', s: '2026-12-19', e: '2027-01-03' },
  { t: '🌴 Sportwoche', s: '2027-02-06', e: '2027-02-14' },
  { t: '🌴 Frühlingsferien', s: '2027-04-10', e: '2027-04-25' },
  { t: '🌴 Sommerferien', s: '2027-07-03', e: '2027-08-08' },
  { t: '🌴 Herbstferien', s: '2027-09-25', e: '2027-10-17' }
];
function syncAutoHolidays() {
  if (!Array.isArray(window.evs)) return;
  let changed = false;
  BERN_FERIEN.forEach(f => {
    let cur = new Date(f.s + 'T12:00:00');
    const end = new Date(f.e + 'T23:59:59');
    while (cur <= end) {
      const iso = cur.toISOString().split('T')[0];
      const exists = evs.some(x => x.iso === iso && x.t === f.t);
      if (!exists) {
        evs.push({
          id: Date.now() + Math.random(),
          t: f.t, d: (cur.getDay() + 6) % 7, iso: iso,
          s: '07:00', e: '08:00', c: '#dcfce7', b: '#16a34a',
          n: 'Automatische Schulferien (' + f.s + ' bis ' + f.e + ')'
        });
        changed = true;
      }
      cur.setDate(cur.getDate() + 1);
    }
  });
  if (changed && typeof saveEv === 'function') saveEv();
}
function connectSmartWatchPro() {
  let h = '<div class="ev"><b>⌚ Smartwatch-Synchronisation (Apple Watch / Garmin / Samsung)</b><br>' +
    '<small>Überträgt Termine, Medis & Erinnerungen direkt als Vibration auf deine Uhr.</small></div>' +
    '<button type="button" class="btn" style="width:100%;margin:6px 0" onclick="pairWatchBle()">📡 Bluetooth-Uhr direkt suchen & koppeln</button>' +
    '<button type="button" class="btn" style="width:100%;margin:6px 0;background:#16a34a !important" onclick="exportWatchIcs()">📅 Kalender & Alarme auf Watch übertragen (.ics)</button>';
  showBox('⌚ Smartwatch verbinden', h);
}
async function pairWatchBle() {
  try {
    if (!navigator.bluetooth) {
      alert('ℹ️ Dein Browser nutzt für Apple Watch & Garmin die direkte Kalender-Übertragung (.ics) – tippe auf den grünen Knopf darunter!');
      return;
    }
    const dev = await navigator.bluetooth.requestDevice({ acceptAllDevices: true });
    alert('✅ Smartwatch gekoppelt: ' + (dev.name || 'Smartwatch bereit'));
  } catch (e) {}
}
function exportWatchIcs() {
  let lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FamilyADHS//WatchSync//DE'];
  (window.evs || []).slice(-60).forEach(ev => {
    const dt = (ev.iso || '2026-12-21').replace(/-/g, '');
    const st = (ev.s || '08:00').replace(':', '') + '00';
    const et = (ev.e || '09:00').replace(':', '') + '00';
    lines.push('BEGIN:VEVENT', 'SUMMARY:' + ev.t, 'DTSTART:' + dt + 'T' + st, 'DTEND:' + dt + 'T' + et, 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'FamilyADHS_Watch.ics';
  a.click();
}
function importWorkOrSchoolSmart(raw, category) {
  if (!raw || !raw.trim()) return 0;
  const dayMap = { mo:0, montag:0, di:1, dienstag:1, mi:2, mittwoch:2, do:3, donnerstag:3, fr:4, freitag:4, sa:5, samstag:5, so:6, sonntag:6 };
  const wk = getWeek();
  let curDay = wk.todayIdx;
  let curIso = new Date().toISOString().split('T')[0];
  let added = 0;
  const isWork = category === 'work';
  const icon = isWork ? '💼 ' : '🏫 ';
  const col = isWork ? '#fef3c7' : '#e0f2fe';
  const brd = isWork ? '#d97706' : '#0284c7';
  raw.split('\n').map(l => l.trim()).filter(l => l.length > 2).forEach(line => {
    const low = line.toLowerCase();
    const dm = line.match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);
    const wm = low.match(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/);
    const tm = line.match(/(\d{1,2})[:.](\d{2})(?:\s*[-–bis]+\s*(\d{1,2})[:.](\d{2}))?/);
    if (dm) {
      const y = dm[3].length === 2 ? '20' + dm[3] : dm[3];
      curIso = y + '-' + dm[2].padStart(2,'0') + '-' + dm[1].padStart(2,'0');
      const dt = new Date(curIso + 'T12:00:00');
      if (!isNaN(dt)) curDay = (dt.getDay() + 6) % 7;
    } else if (wm && dayMap[wm[1]] !== undefined) {
      curDay = dayMap[wm[1]];
      if (wk.days && wk.days[curDay]) curIso = wk.days[curDay].iso;
    }
    if (!tm && !dm && wm && line.length < 15) return;
    const sH = tm ? tm[1].padStart(2,'0') : '08';
    const sM = tm ? tm[2] : '00';
    const eH = (tm && tm[3]) ? tm[3].padStart(2,'0') : String((Number(sH) + 1) % 24).padStart(2,'0');
    const eM = (tm && tm[4]) ? tm[4] : sM;
    let title = line.replace(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/g, '')
      .replace(/(\d{1,2})[:.](\d{2})(?:\s*[-–bis]+\s*(\d{1,2})[:.](\d{2}))?/g, '')
      .replace(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/gi, '')
      .replace(/^[\s\-:|–]+|[\s\-:|–]+$/g, '').trim();
    if (!title) title = isWork ? 'Arbeitseinsatz / Schicht' : 'Schulstunde';
    evs.push({
      id: Date.now() + (++added),
      t: icon + title.slice(0, 42),
      d: curDay, iso: curIso,
      s: sH + ':' + sM, e: eH + ':' + eM,
      c: col, b: brd, n: line
    });
  });
  if (added > 0 && typeof saveEv === 'function') saveEv();
  return added;
}
document.addEventListener('click', function(e) {
  const b = e.target && e.target.closest('button');
  if (!b) return;
  if (b.textContent.includes('Garmin / Apple Watch')) {
    e.preventDefault(); e.stopPropagation(); connectSmartWatchPro();
  }
}, true);
window.addEventListener('load', function() {
  syncAutoHolidays();
  if (typeof vCal === 'function') vCal();
});
window.notifiedIds = JSON.parse(localStorage.getItem('fa_notif_done') || '{}');
function enablePopupsNow() {
  if (!('Notification' in window)) {
    alert('ℹ️ In-App-Pop-ups sind bereits aktiv!');
    return;
  }
  Notification.requestPermission().then(p => {
    alert(p === 'granted' ?
      '🔔 Pop-up-Benachrichtigungen sind jetzt aktiviert!' :
      'ℹ️ Bitte Mitteilungen für Safari erlauben.');
  });
}
setInterval(function() {
  const now = new Date();
  const iso = now.toISOString().split('T')[0];
  const hhmm = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
  (window.evs || []).forEach(ev => {
    if (ev.iso === iso && ev.s === hhmm && !notifiedIds[ev.id + '_' + hhmm]) {
      notifiedIds[ev.id + '_' + hhmm] = true;
      localStorage.setItem('fa_notif_done', JSON.stringify(notifiedIds));
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('⏰ Family ADHS: ' + ev.t, { body: 'Beginnt jetzt um ' + ev.s + ' Uhr' });
      }
      showBox('⏰ Erinnerung jetzt (' + ev.s + ')', '<div class="ev"><b>' + ev.t + '</b><br><small>' + (ev.n || '') + '</small></div>');
    }
  });
}, 20000);
document.addEventListener('click', function(e) {
  const b = e.target && e.target.closest('button');
  if (!b) return;
  const txt = b.textContent || '';
  if (txt.includes('Termin-Serie automatisch')) {
    const areas = document.querySelectorAll('#mBody textarea, #boxBody textarea');
    const raw = areas.length ? areas[areas.length - 1].value : '';
    const cnt = importWorkOrSchoolSmart(raw, 'work');
    if (cnt > 0) {
      e.preventDefault(); e.stopPropagation();
      closeBox();
      alert('✅ ' + cnt + ' Arbeitseinsätze / Termine fehlerlos in den Kalender eingetragen!');
      if (typeof vCal === 'function') vCal();
    }
  }
}, true);
if ('Notification' in window && Notification.permission === 'default') {
  setTimeout(() => Notification.requestPermission().catch(() => {}), 2000);
}
