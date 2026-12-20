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
