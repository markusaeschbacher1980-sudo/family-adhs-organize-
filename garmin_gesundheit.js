let gCfg = JSON.parse(localStorage.getItem('fa_gcfg_v1')) || {adhs:false, sleep:7.5, stress:28, bb:65};
function saveGCfg(){ localStorage.setItem('fa_gcfg_v1', JSON.stringify(gCfg)); }

window.vWissen = function(q='', tab='fokus'){
  const mUrl='https://'+['migusto','migros','ch'].join('.')+'/de/rezepte.html?q=';
  const cUrl='https://'+['fooby','ch'].join('.')+'/de/suche.html?query=';
  const bUrl='https://'+['www','bettybossi','ch'].join('.')+'/de/Rezepte/Suche?q=';
  const gUrl='https://'+['connect','garmin','com'].join('.');

  let essenTip = gCfg.adhs
    ? (gCfg.sleep < 6.5 || gCfg.bb < 45
        ? '🍳 ADHS-Fokus-Essen (wenig Energie): Eier, Quark/Skyr, Nüsse & Beeren für stabiles Dopamin ohne Zucker-Crash + 1 grosses Glas Wasser.'
        : '🐟 ADHS-Balance-Essen: Lachs/Forelle oder Linsen-Bowl mit Vollkorn & Gemüse (Omega-3 & Eisen für Konzentration).')
    : (gCfg.stress > 45
        ? '🥗 Anti-Stress-Küche (ohne ADHS): Warme Gemüse-Suppe oder Vollkorn-Pasta mit Kürbiskernen (Magnesium & B-Vitamine).'
        : '🥙 Alltags-Vitalität: Bunter Teller mit Protein, komplexen Kohlenhydraten & frischem Salat.');

  const tips = gCfg.adhs ? [
    {k:'🧠 ADHS & Essen (Goldene Regel)', v:'Nie auf leeren Magen in den Tag starten – Protein innerhalb von 45 Min. nach dem Aufstehen hilft dem Fokus.'},
    {k:'⏱️ Time Blindness & Pausen', v:'Nach 45 Min. Fokus immer 10 Min. Bewegung oder Tageslicht (ohne Handy-Scrollen).'},
    {k:'👨‍👩‍👧 Eltern-Tipp (ADHS-Kind)', v:'In der Überreizung wenig Worte nutzen, erst beruhigen, später besprechen.'}
  ] : [
    {k:'💚 Gesundheit & Regeneration', v:'2 Liter Wasser über den Tag verteilen und abends 30 Min. vor dem Schlafen Blaulicht reduzieren.'},
    {k:'🚶 Alltagsbewegung', v:'15 Minuten zügiges Gehen nach dem Mittagessen senkt Stress und stabilisiert die Energie.'},
    {k:'👨‍👩‍👧 Familien-Balance', v:'Feste gemeinsame Essenszeiten geben allen Struktur und Ruhe.'}
  ];

  const res = tips.filter(x => (x.k + x.v).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><h3>📚 Gesundheit, Ernährung & Ratgeber</h3><br>';
  h += '<div style="background:'+(gCfg.adhs?'#fef3c7':'#dcfce7')+';border:2px solid '+(gCfg.adhs?'#ea8c1e':'#16a34a')+';padding:12px;border-radius:14px;margin-bottom:10px">';
  h += '<label style="font-weight:800;font-size:13px;cursor:pointer"><input type="checkbox" '+(gCfg.adhs?'checked':'')+' onchange="gCfg.adhs=this.checked;saveGCfg();vWissen()"> 🧠 Ich bestätige: Ich habe ADHS (Essen & Ratschläge gezielt auf ADHS anpassen)</label>';
  h += '<div style="font-size:11px;margin-top:4px;color:#475569">'+(gCfg.adhs?'✓ Aktiv: Empfehlungen sind auf Dopamin, Protein & Reizschutz abgestimmt.':'ℹ️ Standard-Modus: Allgemeine Gesundheits- & Ernährungstipps (für Personen ohne ADHS).')+'</div></div>';

  h += '<div style="background:#faf3dd;border:1px solid #e7d8b1;padding:12px;border-radius:14px;margin-bottom:10px">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b>⌚ Garmin Gesundheits-Check</b><a href="'+gUrl+'" target="_blank" class="btn" style="background:#0284c7;text-decoration:none">Garmin Connect ↗</a></div>';
  h += '<div style="font-size:12px;margin-bottom:6px">😴 Schlaf: <b>'+gCfg.sleep+'h</b> • ⚡ Stress: <b>'+gCfg.stress+'/100</b> • 🔋 Body Battery: <b>'+gCfg.bb+'%</b> ';
  h += '<button class="btn" style="padding:2px 7px;margin-left:4px" onclick="gCfg.sleep=Number(prompt(\'Garmin Schlaf (Std.):\',gCfg.sleep))||gCfg.sleep;gCfg.stress=Number(prompt(\'Garmin Stress (0-100):\',gCfg.stress))||gCfg.stress;gCfg.bb=Number(prompt(\'Garmin Body Battery (0-100):\',gCfg.bb))||gCfg.bb;saveGCfg();vWissen()">✎ Werte</button></div>';
  h += '<div style="background:#fff;padding:8px 10px;border-radius:10px;font-size:12px;border-left:4px solid #2e6f40"><b>🍽️ Essens-Empfehlung heute:</b><br>'+essenTip+'</div></div>';

  h += '<div style="background:#fff;border:1px solid #e6dec8;padding:10px;border-radius:12px;margin-bottom:10px"><b>🍳 Passende Rezepte suchen (Migros, Coop & Betty Bossi)</b><div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><input id="rzQ" placeholder="Zutat (z.B. Eier, Lachs, Linsen)..." style="flex:1;padding:6px;border:1px solid #cbd5e1;border-radius:8px"><button class="btn" style="background:#ff6600" onclick="window.open(\''+mUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🟠 Migusto ↗</button><button class="btn" style="background:#e11d48" onclick="window.open(\''+cUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🔴 FOOBY ↗</button><button class="btn" style="background:#d97706" onclick="window.open(\''+bUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🟡 Betty Bossi ↗</button></div></div>';
  h += '<input oninput="vWissen(this.value)" value="'+q+'" placeholder="🔍 Tipps durchsuchen..." style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:8px">';
  h += res.map(x => '<div class="ev"><b>'+x.k+':</b> '+x.v+'</div>').join('') + '</div>';
  document.getElementById('view').innerHTML = h;
};

if(typeof vidData !== 'undefined'){
  vidData.push(
    {ico:'⌚', t:'6. Garmin-Uhr koppeln & ADHS-Ernährung', k:'Öffne im Ratgeber Garmin Connect, übertrage Schlaf, Stress und Body Battery und bestätige oben ob du ADHS hast. So erhältst du massgeschneiderte Essens- und Gesundheitstipps.'},
    {ico:'🔄', t:'7. Gemeinsam nutzen (iCloud-Sync)', k:'Installiert die App auf beiden iPhones über Teilen und Zum Home-Bildschirm. Teilt in der Dateien-App einen iCloud-Ordner und tauscht über den Sync-Button euren Kalender und eure To-dos aus.'}
  );
}
