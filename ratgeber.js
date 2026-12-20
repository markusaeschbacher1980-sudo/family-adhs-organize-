window.watchDat = JSON.parse(
  localStorage.getItem('fa_watch')) || {
  puls: 68, steps: 4200, stress: 'Niedrig', sync: '08:00'
};
function editWatch() {
  const p = prompt('⌚ Puls (bpm):', watchDat.puls);
  const st = prompt('👟 Schritte:', watchDat.steps);
  const sr = prompt('⚡ Stress:', watchDat.stress);
  if (p) watchDat.puls = Number(p) || watchDat.puls;
  if (st) watchDat.steps = Number(st) || watchDat.steps;
  if (sr) watchDat.stress = sr.trim() || watchDat.stress;
  watchDat.sync = new Date().toLocaleTimeString('de-CH',
    { hour: '2-digit', minute: '2-digit' });
  localStorage.setItem('fa_watch', JSON.stringify(watchDat));
  vRatgeber('');
}
adhsTopics.unshift(
  { t: '⚡ Kurzgericht (10 Min.): Rührei-Toast & Rohkost',
    d: 'Eier, Vollkornbrot & Gurke: viel Protein, sofort.' },
  { t: '⚡ Kurzgericht (12 Min.): One-Pot-Pasta & Erbsen',
    d: 'Teigwaren, TK-Erbsen & Frischkäse in 1 Topf.' },
  { t: '💛 Eltern-Ratgeber: Hausaufgaben ohne Kampf',
    d: 'Erst 20 Min. Pause, dann 15-Min.-Timer – Stopp.' },
  { t: '🥗 ADHS-Ernährung: Protein-Start & Dopamin',
    d: 'Morgens Eiweiss stabilisiert Blutzucker & Fokus.' }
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
    (x.t + x.d).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box"><h3>📚 ADHS-Ratgeber & Küche</h3>';
  h += '<div class="ev" style="background:#0f172a;color:#fff;';
  h += 'margin:8px 0"><div style="display:flex;';
  h += 'justify-content:space-between"><b>⌚ Smartwatch-Sync</b>';
  h += '<button class="btn" style="padding:2px 8px;background:#0284c7" ';
  h += 'onclick="editWatch()">✎ Uhr</button></div>';
  h += '<small>❤️ ' + watchDat.puls + ' bpm • 👟 ' + watchDat.steps;
  h += ' • ⚡ ' + watchDat.stress + ' (' + watchDat.sync + ')</small>';
  h += '<button class="btn" style="width:100%;margin-top:6px;';
  h += 'background:#4f46e5" onclick="vCoach()">';
  h += '🧠 ADHS-Coach & Fokus</button></div>';
  h += '<div class="ev" style="background:#fef3c7;display:flex;';
  h += 'justify-content:space-between;align-items:center">';
  h += '<div><b>❤️ Gesundheit:</b> Schlaf ' + hDat.sleep + 'h • ';
  h += 'Energie ' + hDat.energy + '% • 💧 ' + hDat.water + '</div>';
  h += '<div><button class="btn" style="padding:3px 7px;';
  h += 'background:#0284c7" onclick="addH2o()">+1 💧</button> ';
  h += '<button class="btn" style="padding:3px 7px;';
  h += 'background:#d97706" onclick="editH()">✎</button></div></div>';
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" ';
  h += 'value="' + q + '" placeholder="🔍 ADHS, Kurzgericht, Pasta..." ';
  h += 'style="width:100%;padding:8px;margin:8px 0">';
  h += '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">';
  h += '<button class="btn" style="background:#e11d48" ';
  h += 'onclick="openRecipe(\'bb\',ratQ.value)">🍰 Betty Bossi</button>';
  h += '<button class="btn" style="background:#16a34a" ';
  h += 'onclick="openRecipe(\'fb\',ratQ.value)">🥗 FOOBY</button>';
  h += '<button class="btn" style="background:#0284c7" ';
  h += 'onclick="openRecipe(\'jo\',ratQ.value)">👨‍🍳 Jamie Oliver</button>';
  h += '<button class="btn" style="background:#ea8c1e" ';
  h += 'onclick="openRecipe(\'mg\',ratQ.value)">🥕 Migros</button>';
  h += '<button class="btn" style="background:#dc2626" ';
  h += 'onclick="openRecipe(\'cp\',ratQ.value)">🛒 Coop</button></div>';
  h += list.map(x => '<div class="ev"><b>' + x.t + ':</b><br>';
  h += '<small>' + x.d + '</small></div>').join('') + '</div>';
  view.innerHTML = h;
};
