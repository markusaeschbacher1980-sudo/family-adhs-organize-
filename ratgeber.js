window.watchDat = JSON.parse(
  localStorage.getItem('fa_watch') || 'null'
) || { puls: 68, steps: 4200, stress: 'Niedrig' };
function editWatch() {
  const p = prompt('⌚ Puls:', watchDat.puls);
  const s = prompt('👟 Schritte:', watchDat.steps);
  const r = prompt('⚡ Stress:', watchDat.stress);
  if (p) watchDat.puls = Number(p) || 68;
  if (s) watchDat.steps = Number(s) || 0;
  if (r) watchDat.stress = r.trim() || 'Niedrig';
  localStorage.setItem('fa_watch',
    JSON.stringify(watchDat));
  vRatgeber('');
}
adhsTopics.unshift(
  { t: '⚡ Kurzgericht: Rührei-Toast & Rohkost',
    d: '10 Min.: Eier, Vollkornbrot & Gurke.' },
  { t: '⚡ Kurzgericht: One-Pot-Pasta & Erbsen',
    d: '12 Min.: Pasta, Erbsen & Frischkäse.' },
  { t: '💛 Eltern-Ratgeber: Hausaufgaben',
    d: '20 Min. Pause, dann 15 Min. Timer.' },
  { t: '🥗 ADHS-Ernährung: Protein-Start',
    d: 'Morgens Eiweiss für ruhigen Fokus.' }
);
function openRecipe(site, q) {
  const t = encodeURIComponent((q || '').trim());
  const u = {
    bb: 'https://bettybossi.ch' + t,
    fb: 'https://fooby.ch' + t,
    jo: 'https://jamieoliver.com' + t,
    mg: 'https://migros.ch' + t,
    cp: 'https://coop.ch' + t
  };
  window.open(u[site], '_blank');
}
vRatgeber = function(q) {
  q = q || '';
  const list = adhsTopics.filter(x =>
    (x.t + x.d).toLowerCase()
    .includes(q.toLowerCase()));
  let h = '<div class="box">';
  h += '<h3>📚 Ratgeber, ADHS & Küche</h3>';
  h += '<div class="ev" style="background:' +
    '#0f172a;color:#fff;margin:8px 0">';
  h += '<div style="display:flex;' +
    'justify-content:space-between">';
  h += '<b>⌚ Smartwatch-Sync</b>';
  h += '<button class="btn" style="padding:' +
    '2px 8px;background:#0284c7" ' +
    'onclick="editWatch()">✎ Uhr</button>';
  h += '</div><small>❤️ ' + watchDat.puls +
    ' bpm • 👟 ' + watchDat.steps +
    ' • ⚡ ' + watchDat.stress + '</small>';
  h += '<button class="btn" style="width:100%;' +
    'margin-top:6px;background:#4f46e5" ' +
    'onclick="vCoach()">🧠 ADHS-Coach</button>';
  h += '</div><div class="ev" style="' +
    'background:#fef3c7;display:flex;' +
    'justify-content:space-between">';
  h += '<div><b>❤️ Gesundheit:</b> ' +
    hDat.sleep + 'h • 💧 ' + hDat.water +
    '</div><div><button class="btn" ' +
    'style="padding:3px 7px" ' +
    'onclick="addH2o()">+1 💧</button></div>';
  h += '</div><input id="ratQ" value="' + q +
    '" oninput="vRatgeber(this.value)" ' +
    'placeholder="🔍 Suche: ADHS, Pasta..." ' +
    'style="width:100%;padding:8px;margin:8px 0">';
  h += '<div style="display:flex;gap:5px;' +
    'flex-wrap:wrap;margin-bottom:8px">';
  h += '<button class="btn" style="background:' +
    '#e11d48" onclick="openRecipe(\'bb\',' +
    'ratQ.value)">🍰 Betty Bossi</button>';
  h += '<button class="btn" style="background:' +
    '#16a34a" onclick="openRecipe(\'fb\',' +
    'ratQ.value)">🥗 FOOBY</button>';
  h += '<button class="btn" style="background:' +
    '#0284c7" onclick="openRecipe(\'jo\',' +
    'ratQ.value)">👨‍🍳 Jamie Oliver</button>';
  h += '<button class="btn" style="background:' +
    '#ea8c1e" onclick="openRecipe(\'mg\',' +
    'ratQ.value)">🥕 Migros</button>';
  h += '<button class="btn" style="background:' +
    '#dc2626" onclick="openRecipe(\'cp\',' +
    'ratQ.value)">🛒 Coop</button></div>';
  h += list.map(x => '<div class="ev"><b>' +
    x.t + ':</b><br><small>' + x.d +
    '</small></div>').join('') + '</div>';
  view.innerHTML = h;
};
adhsTopics.unshift(
  { t: '🍝 Rezept (12 Min.): Schnelle Rahm-Erbsen-Pasta',
    d: 'Zutaten: 250g Pasta, 150g TK-Erbsen, 1 Becher Frischkäse, Salz/Pfeffer. Alles in 1 Topf 10 Min. kochen, Frischkäse unterrühren – fertig!' },
  { t: '🌯 Rezept (10 Min.): Knusper-Wraps für die Familie',
    d: 'Zutaten: Weizen-Wraps, Pouletstreifen/Hummus, Mais, Gurke, Reibkäse. Schälchen auf den Tisch stellen – jeder rollt seinen Wrap selbst.' },
  { t: '🍳 Rezept (8 Min.): Schweizer Rührei-Rösti-Pfanne',
    d: 'Zutaten: Fertig-Rösti, 4 Eier, Schnittlauch, Cherrytomaten. Rösti anbraten, verquirlte Eier darübergiessen und 4 Min. stocken lassen.' }
);
openRecipe = function(site, q) {
  const t = encodeURIComponent((q || '').trim());
  const u = {
    bb: t ? 'https://bettybossi.ch' + t : 'https://bettybossi.ch',
    fb: t ? 'https://fooby.ch' + t : 'https://fooby.ch',
    jo: t ? 'https://jamieoliver.com' + t : 'https://jamieoliver.com',
    mg: t ? 'https://migros.ch' + t : 'https://migros.ch',
    cp: t ? 'https://coop.ch' + t : 'https://coop.ch'
  };
  window.open(u[site], '_blank');
};
openRecipe = function(site, q) {
  const t = encodeURIComponent((q || '').trim());
  const u = {
    bb: t ? 'https://bettybossi.ch' + t : 'https://bettybossi.ch',
    fb: t ? 'https://fooby.ch' + t : 'https://fooby.ch',
    jo: t ? 'https://jamieoliver.com' + t : 'https://jamieoliver.com',
    mg: t ? 'https://migros.ch' + t : 'https://migros.ch',
    cp: t ? 'https://coop.ch' + t : 'https://coop.ch'
  };
  window.open(u[site], '_blank');
};
openRecipe = function(site, q) {
  const t = encodeURIComponent((q || '').trim());
  const u = {
    bb: t ? 'https://bettybossi.ch' + t : 'https://bettybossi.ch',
    fb: t ? 'https://fooby.ch' + t : 'https://fooby.ch',
    jo: t ? 'https://jamieoliver.com' + t : 'https://jamieoliver.com',
    mg: t ? 'https://migros.ch' + t : 'https://migros.ch',
    cp: t ? 'https://coop.ch' + t : 'https://coop.ch'
  };
  window.open(u[site], '_blank');
};
getGuideSteps = function() {
  return [
    { ico: '📅', t: '1. 24H- & Monatskalender',
      d: 'Wochenansicht, rote Zeitlinie & Mini-Kalender.' },
    { ico: '🔐', t: '2. Sicheres Familien-Login',
      d: 'SHA-256-Passwort, Sperre & Einladungs-Link.' },
    { ico: '🧠', t: '3. ADHS-Coach & Start-Fokus',
      d: '5-/15-Min.-Timer & Akut-Tipps bei Reizflut.' },
    { ico: '🎤', t: '4. Diktat & Sprachaufnahme',
      d: 'Termine, Erinnerungen & Orte sprechen/aufnehmen.' },
    { ico: '💊', t: '5. Medis-Scanner & Vorrat',
      d: 'Packung scannen, Foto & Vorrat im Kalender.' },
    { ico: '🏫', t: '6. Schule, Medien & Ferien',
      d: 'Ferien-Check, Foto/PDF-Scan & eigene Links.' },
    { ico: '⌚', t: '7. Smartwatch, Gesundheit & Küche',
      d: 'Uhr-Sync, Kurzgerichte & 5 Rezept-Portale.' },
    { ico: '🛡️', t: '8. Update-Wahl & Urheber-Cockpit',
      d: 'Freie Update-Wahl, Backup & Detail-Statistik.' }
  ];
};
runAppSelfTest = function() {
  const c = [
    ['💾 Lokaler Speicher', !!window.localStorage],
    ['🔐 Krypto-Login (SHA-256)', !!window.sha256],
    ['📅 24H- & Monatskalender', !!window.renderMiniHtml],
    ['🧠 ADHS-Coach & Fokus', !!window.vCoach],
    ['⏰ Erinnerungen', !!window.vRem],
    ['💊 Medis-Scanner & Foto', !!window.openMediForm],
    ['🎤 Diktat & 🎙️ Audio', !!window.toggleAudioRec],
    ['🧭 Wo ist was?', !!window.openWiwForm],
    ['🏫 Schule, Medien & Ferien', !!window.checkFerienStatus],
    ['📧 E-Mail Serienplaner', !!window.parseMailSeries],
    ['⌚ Smartwatch & Vital-Sync', !!window.editWatch],
    ['🍳 Koch-Welt (5 Portale)', !!window.openRecipe],
    ['✨ Putzplan & Eventplaner', !!window.vPutz],
    ['🌤️ Wetter & Update-Wahl', !!window.acceptNewVer],
    ['📊 Detail-Statistik', !!window.openAdminRev]
  ];
  let ok = 0;
  const r = c.map(([n, p]) => {
    if (p) ok++;
    return '<div class="ev" style="margin:4px 0;' +
      'border-color:' + (p ? '#16a34a' : '#e11d48') +
      '">' + (p ? '✅ ' : '❌ ') + '<b>' + n +
      '</b></div>';
  }).join('');
  showBox('🧪 Systemtest (' + ok + '/15 OK)', r);
};
window.checkFerienStatus = function() {
  const td = new Date().toISOString().split('T')[0];
  const cur = ferienList.find(f =>
    td >= f.von && td <= f.bis);
  if (cur) return '🌴 <b>Aktuell Ferien:</b> ' +
    cur.t + ' (bis ' + cur.bis + ')';
  const nx = ferienList.filter(f => f.von > td)
    .sort((a, b) => a.von.localeCompare(b.von))[0];
  if (nx) {
    const df = Math.ceil((new Date(nx.von) -
      new Date(td)) / 86400000);
    return '⏳ <b>Nächste Ferien:</b> ' + nx.t +
      ' in ' + df + ' Tagen';
  }
  return 'ℹ️ Keine kommenden Ferien eingetragen.';
};
const _oldSch = vSchule;
vSchule = function() {
  _oldSch();
  const box = view.querySelector('.box');
  if (!box) return;
  const info = '<div class="ev" style="background:' +
    '#dcfce7;border-color:#16a34a;margin:8px 0">' +
    checkFerienStatus() + '</div>';
  box.querySelector('h3')
    .insertAdjacentHTML('afterend', info);
};
runAppSelfTest = function() {
  const c = [
    ['💾 Lokaler Speicher', !!window.localStorage],
    ['🔐 Krypto-Login (SHA-256)', !!window.sha256],
    ['📅 24H- & Monatskalender', !!window.renderMiniHtml],
    ['🧠 ADHS-Coach & Fokus', !!window.vCoach],
    ['⏰ Erinnerungen', !!window.vRem],
    ['💊 Medis-Scanner & Foto', !!window.openMediForm],
    ['🎤 Diktat & 🎙️ Audio', !!window.toggleAudioRec],
    ['🧭 Wo ist was?', !!window.openWiwForm],
    ['🏫 Schule, Medien & Ferien', !!window.checkFerienStatus],
    ['📧 E-Mail Serienplaner', !!window.parseMailSeries],
    ['⌚ Smartwatch & Vital-Sync', !!window.editWatch],
    ['📚 Ratgeber & Gesundheit', !!window.vRatgeber],
    ['🍳 Koch-Welt (5 Portale)', !!window.openRecipe],
    ['✨ Putzplan & Eventplaner', !!window.vPutz],
    ['🌤️ Wetter & Update-Wahl', !!window.acceptNewVer],
    ['📊 Detail-Statistik', !!window.openAdminRev]
  ];
  let ok = 0;
  const r = c.map(([n, p]) => {
    if (p) ok++;
    return '<div class="ev" style="margin:4px 0;' +
      'border-color:' + (p ? '#16a34a' : '#e11d48') +
      '">' + (p ? '✅ ' : '❌ ') + '<b>' + n +
      '</b></div>';
  }).join('');
  showBox('🧪 Systemtest (' + ok + '/16 OK)', r);
};
const _vhVid = vHub;
vHub = function() {
  _vhVid();
  const box = view.querySelector('.box');
  if (!box) return;
  const vid = box.querySelector('div');
  if (!vid || document.getElementById('vidBar')) return;
  const pct = Math.round(((gIdx + 1) / 8) * 100);
  const acts = [vCal, lockApp, vCoach, () => openForm('term'),
    vMedis, vSchule, () => vRatgeber(''), openAdminRev];
  let bar = '<div id="vidBar" style="background:#334155;height:5px;' +
    'border-radius:4px;margin:8px 0"><div style="background:#22c55e;' +
    'height:5px;border-radius:4px;width:' + pct + '%"></div></div>';
  vid.insertAdjacentHTML('beforeend', bar);
  const goBtn = document.createElement('button');
  goBtn.className = 'btn';
  goBtn.style.cssText = 'margin-left:6px;background:#0284c7;padding:4px 9px';
  goBtn.textContent = '👁️ Live zeigen';
  goBtn.onclick = () => { if (acts[gIdx]) acts[gIdx](); };
  vid.appendChild(goBtn);
};
