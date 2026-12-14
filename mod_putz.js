let putz = ld("o8_putz", [
  {r:"🪟 Vorbereitung (20m)", s:"Alle Fenster weit öffnen & WC-/Kalkreiniger einwirken lassen", ok:false, at:""},
  {r:"🚿 Bad 1 & 2 (50m)", s:"Spiegel, Becken, Dusche, Armaturen & WC reinigen", ok:false, at:""},
  {r:"🍳 Küche (40m)", s:"Oberschränke, Herd, Arbeitsplatte, Spüle & Tisch abwischen", ok:false, at:""},
  {r:"🛋️ Wohn- & Schlafzimmer (30m)", s:"Staubwischen, Kissen & Betten richten, Lichtschalter abwischen", ok:false, at:""},
  {r:"🧹 Böden 114m² (40m)", s:"Staubsaugen, feucht wischen (Bäder zuletzt), Müll & Lappen", ok:false, at:""}
]);
let fMode = true;

function togglePutz(i){
  if(!confirm("Putzposition wirklich sauber erledigt & verbindlich bestätigen?")) return;
  putz[i].ok = !putz[i].ok;
  putz[i].at = putz[i].ok ? new Date().toLocaleTimeString("de-CH", {hour:"2-digit", minute:"2-digit"}) : "";
  sv("o8_putz", putz);
  vPutz();
}

function vPutz(){
  const done = putz.filter(x => x.ok).length;
  const pct = Math.round((done / putz.length) * 100);
  const nxt = putz.findIndex(x => !x.ok);
  let h = '<div class="box" style="max-width:700px;margin:0 auto">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px">' +
      '<h3>✨ ADHS-Putzplan 114 m² (mit Bestätigung)</h3>' +
      '<div><button class="btn-g" onclick="fMode=!fMode;vPutz()">' + (fMode ? "📋 Ganze Liste" : "🎯 1-Schritt-Fokus") + '</button> ' +
      '<button class="btn-g" onclick="putz.forEach(x=>{x.ok=false;x.at=\'\'});sv(\'o8_putz\',putz);vPutz()">🔄 Reset</button></div>' +
    '</div>' +
    '<div style="background:#faf3dd;padding:8px 12px;border-radius:10px;margin-bottom:12px"><small><b>Fortschritt: ' + done + '/' + putz.length + ' (' + pct + '%)</b></small>' +
      '<div style="background:#e7d8b1;height:8px;border-radius:4px;margin-top:4px"><div style="width:' + pct + '%;background:#16a34a;height:100%;border-radius:4px"></div></div></div>';

  if(fMode){
    h += nxt === -1
      ? '<div class="ev" style="padding:18px;justify-content:center"><b>🎉 Alle 114 m² komplett erledigt & bestätigt!</b></div>'
      : '<div style="background:#fff;border:2px solid #d97706;padding:16px;border-radius:14px"><b>' + putz[nxt].r + '</b><div style="background:#faf3dd;padding:12px;border-radius:10px;font-size:15px;font-weight:800;margin:10px 0">👉 Jetzt nur das tun:<br><span style="color:#b45309">' + putz[nxt].s + '</span></div><button class="btn" style="width:100%;background:#16a34a;padding:11px" onclick="togglePutz(' + nxt + ')">✓ Prüfen & Verbindlich bestätigen</button></div>';
  } else {
    putz.forEach((p, i) => {
      h += '<div class="ev" style="border-color:' + (p.ok ? "#16a34a" : "#d97706") + '"><div><b>' + p.r + '</b><div style="font-size:12px">' + p.s + '</div>' + (p.at ? '<small style="color:#16a34a">✓ Bestätigt um ' + p.at + ' Uhr</small>' : "") + '</div>' +
        '<button class="btn" style="background:' + (p.ok ? "#16a34a" : "#d97706") + '" onclick="togglePutz(' + i + ')">' + (p.ok ? "✓ Bestätigt" : "Bestätigen") + '</button></div>';
    });
  }
  document.getElementById("view").innerHTML = h + "</div>";
}
