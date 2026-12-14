const navBar = document.getElementById("topNav");
if(navBar && !document.getElementById("btnEventsNav")){
  navBar.querySelector("button").insertAdjacentHTML("afterend", '<button id="btnEventsNav" onclick="vEvents()">🎉 Events</button>');
}

let famEvents = ld("o8_famev", [
  {t:"Tierpark Dählhölzli Bern", d:"2026-12-19", loc:"Bern (10 Min. ab Köniz)", info:"Ideal für ruhigen Vormittag mit Tochter", url:"https://tierpark-bern.ch"},
  {t:"Gurten – Park im Grünen", d:"2026-12-20", loc:"Köniz / Wabern", info:"Gurtenbahn, Spielplatz & Winterspaziergang", url:"https://gurtenpark.ch"},
  {t:"Berner Sternenmarkt & Altstadt", d:"2026-12-22", loc:"Kleine Schanze Bern", info:"Lichter & warmer Punsch am Nachmittag", url:"https://bernersternenmarkt.ch"}
]);

window.vEvents = function(){
  let h = '<div class="box" style="max-width:720px;margin:0 auto">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:6px">' +
      '<h3>🎉 Familien-Eventplaner (Köniz & Bern)</h3>' +
      '<button class="btn" onclick="openAddEventModal()">+ Eigenes Event planen</button>' +
    '</div>';

  famEvents.forEach((ev, i) => {
    h += '<div class="ev" style="border-color:#9333ea;padding:10px">' +
      '<div><b>🎉 ' + ev.t + '</b><div style="font-size:12px;color:#6b5c3e">📅 ' + ev.d + ' • 📍 ' + ev.loc + '</div><div style="font-size:11px;margin-top:2px">' + ev.info + '</div></div>' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap">' +
        '<button class="btn" style="background:#9333ea" onclick="evs.push({d:5,h:10,dur:3,t:\'10:00-13:00 🎉 ' + ev.t + '\',c:\'#9333ea\'});sv(\'o8_evs\',evs);alert(\'✓ Im Wochenkalender (Samstag) eingetragen!\');vCal()">+ Kalender</button>' +
        (ev.url ? '<a class="btn-g" href="' + ev.url + '" target="_blank" rel="noopener" style="text-decoration:none">Info ↗</a>' : '') +
        '<button class="btn-g" onclick="famEvents.splice(' + i + ',1);sv(\'o8_famev\',famEvents);vEvents()">✕</button>' +
      '</div></div>';
  });
  document.getElementById("view").innerHTML = h + '</div>';
};

window.openAddEventModal = function(){
  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:400px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>🎉 Neues Familien-Event</b>' +
    '<input id="evTit" placeholder="Event-Titel (z.B. Hallenbad, Zoo, Ausflug)..." style="width:100%;padding:8px;margin:8px 0">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><input id="evDat" type="date" value="2026-12-19" style="padding:7px"><input id="evLoc" placeholder="Ort (z.B. Köniz, Bern)" style="padding:7px"></div>' +
    '<input id="evInf" placeholder="Kurze Notiz (z.B. Rucksack packen)..." style="width:100%;padding:8px;margin-bottom:10px">' +
    '<button class="btn" style="width:100%;background:#9333ea" onclick="if(evTit.value.trim()){famEvents.unshift({t:evTit.value.trim(),d:evDat.value,loc:evLoc.value||\'Köniz\',info:evInf.value,url:\'\'});sv(\'o8_famev\',famEvents);closeM();vEvents()}">✓ Event speichern</button></div>';
};

window.openNewEv = function(d){
  const days = ["Mo","Di","Mi","Do","Fr","Sa","So"];
  const cols = ["#e2001a","#16a34a","#0d9488","#d97706","#9333ea","#2563eb"];
  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:410px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>📅 Termin, Arbeitstage & Serie</b>' +
    '<input id="nTit" placeholder="Titel (z.B. Veloplus, Ferien, Schule, Arzt)..." style="width:100%;padding:8px;margin:8px 0">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><label style="font-size:11px">Von:<input id="nS" type="time" value="08:00" style="width:100%;padding:6px"></label><label style="font-size:11px">Bis:<input id="nE" type="time" value="17:00" style="width:100%;padding:6px"></label></div>' +
    '<div style="background:#faf3dd;padding:8px;border-radius:10px;margin-bottom:8px"><small><b>📆 Arbeitstage / Wochentage wählen:</b></small><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">' +
    days.map((lb, ix) => '<label style="background:#fff;padding:4px 7px;border-radius:6px;font-size:11px;font-weight:700;border:1px solid #e7d8b1"><input type="checkbox" class="wdC" value="' + ix + '" ' + (ix===d ? "checked" : "") + '> ' + lb + '</label>').join("") +
    '</div></div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">' +
      '<select id="nRep" style="padding:7px"><option value="once">Einmalig</option><option value="weekly">🔁 Jede Woche</option><option value="monthly">🔁 Monatlich</option></select>' +
      '<label style="font-size:12px;display:flex;align-items:center;gap:5px"><input id="nBell" type="checkbox" checked> 🔔 Mit Wecker</label>' +
    '</div>' +
    '<div style="display:flex;gap:6px;align-items:center;margin-bottom:10px"><small><b>Farbe:</b></small>' +
    cols.map((c, idx) => '<label style="cursor:pointer"><input type="radio" name="evCol" value="' + c + '" ' + (idx===0?"checked":"") + ' style="display:none"><span onclick="this.parentElement.parentElement.querySelectorAll(\'span\').forEach(s=>s.style.borderColor=\'transparent\');this.style.borderColor=\'#000\'" style="display:inline-block;width:22px;height:22px;border-radius:50%;background:' + c + ';border:2px solid ' + (idx===0?"#000":"transparent") + '"></span></label>').join("") +
    '</div>' +
    '<button class="btn" style="width:100%;padding:10px" onclick="saveProTermin(' + d + ')">✓ Termin & Serie speichern</button></div>';
};

window.saveProTermin = function(defD){
  const tit = document.getElementById("nTit").value.trim();
  if(!tit) return;
  const s = document.getElementById("nS").value, e = document.getElementById("nE").value;
  const h1 = Number(s.split(":")[0]), h2 = Number(e.split(":")[0]);
  const rep = document.getElementById("nRep").value !== "once" ? " 🔁" : "";
  const bell = document.getElementById("nBell").checked ? " 🔔" : "";
  const col = document.querySelector('input[name="evCol"]:checked')?.value || "#d97706";
  const picked = Array.from(document.querySelectorAll(".wdC:checked")).map(x => Number(x.value));
  (picked.length ? picked : [defD]).forEach(dayIdx => {
    evs.push({d:dayIdx, h:h1, dur:Math.max(h2-h1, 1), t:s + "-" + e + " " + tit + rep + bell, c:col});
  });
  sv("o8_evs", evs); closeM(); vCal();
};
