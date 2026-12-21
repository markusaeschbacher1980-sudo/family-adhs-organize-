syncAutoHolidays = function() {
  if (localStorage.getItem('fa_ferien_done_2027') === '1') return;
  if (!Array.isArray(window.evs)) return;
  const fList = [
    { t: '🌴 Winterferien', s: '2026-12-19', e: '2027-01-03' },
    { t: '🌴 Sportwoche', s: '2027-02-06', e: '2027-02-14' },
    { t: '🌴 Frühlingsferien', s: '2027-04-10', e: '2027-04-25' },
    { t: '🌴 Sommerferien', s: '2027-07-03', e: '2027-08-08' },
    { t: '🌴 Herbstferien', s: '2027-09-25', e: '2027-10-17' }
  ];
  const existSet = new Set(evs.map(x => x.iso + '_' + x.t));
  fList.forEach(f => {
    let cur = new Date(f.s + 'T12:00:00');
    const end = new Date(f.e + 'T23:59:59');
    while (cur <= end) {
      const iso = cur.toISOString().split('T')[0];
      if (!existSet.has(iso + '_' + f.t)) {
        evs.push({
          id: Date.now() + Math.random(), t: f.t,
          d: (cur.getDay() + 6) % 7, iso: iso,
          s: '07:00', e: '08:00', c: '#dcfce7', b: '#16a34a',
          n: 'Schulferien (' + f.s + ' bis ' + f.e + ')'
        });
      }
      cur.setDate(cur.getDate() + 1);
    }
  });
  localStorage.setItem('fa_ferien_done_2027', '1');
  if (typeof saveEv === 'function') saveEv();
};
