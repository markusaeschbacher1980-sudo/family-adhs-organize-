const navB = document.getElementById("topNav");
if(navB && !document.getElementById("btnEvNav")){
  navB.querySelector("button").insertAdjacentHTML("afterend", '<button id="btnEvNav" onclick="vEvents()">🎉 Events</button>');
}

let famEv = ld("o8_famev", [
  {t:"Tierpark Dählhölzli Bern", d:"Sa 19. Dez", loc:"Bern", info:"Ruhiger Vormittag mit Tochter", url:"https://tierpark-bern.ch"},
  {t:"Gurten Park im Grünen", d:"So 20. Dez", loc:"Köniz", info:"Gurtenbahn & Spielplatz", url:"https://gurtenpark.ch"}
]);

window.vEvents = function(){
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>🎉 Familien-Events</h3><button class="btn" onclick="openAddEv()">+ Event</button></div>';
  famEv.forEach((ev, i) => {
    h += '<div class="ev" style="border-color:#9333ea"><div><b>🎉 ' + ev.t + '</b><div style="font-size:12px">' + ev.d + ' • ' + ev.loc + ' – ' + ev.info + '</div></div>' +
      '<div><button class="btn" style="background:#9333ea" onclick="evs.push({d:5,h:10,dur:3,t:\'10:00-13:00 🎉 ' + ev.t + '\',c:\'#9333ea\'});sv(\'o8_evs\',evs);vCal()">+ Kalender</button> ' +
      '<button class="btn-g" onclick="famEv.splice(' + i + ',1);sv(\'o8_famev\',famEv);vEvents()">✕</button></div></div>';
  });
  document.getElementById("view").innerHTML = h + '</div>';
};

window.openAddEv = function(){
  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:380px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>🎉 Neues Event</b>' +
    '<input id="eT" placeholder="Titel..." style="width:100%;padding:7px;margin:6px 0">' +
    '<input id="eD" placeholder="Datum (z.B. Sa 26. Dez)" style="width:100%;padding:7px;margin-bottom:6px">' +
    '<input id="eL" placeholder="Ort (z.B. Köniz)" style="width:100%;padding:7px;margin-bottom:8px">' +
    '<button class="btn" style="width:100%;background:#9333ea" onclick="if(eT.value){famEv.unshift({t:eT.value,d:eD.value||\'Wochenende\',loc:eL.value||\'Köniz\',info:\'\'});sv(\'o8_famev\',famEv);closeM();vEvents()}">Speichern</button></div>';
};

window.openNewEv = function(d){
  const days = ["Mo","Di","Mi","Do","Fr","Sa","So"];
  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:400px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>📅 Termin & Arbeitstage</b>' +
    '<input id="nTit" placeholder="Titel (z.B. Veloplus, Ferien, Arzt)..." style="width:100%;padding:7px;margin:8px 0">' +
    '<div style="display:flex;gap:6px;margin-bottom:8px"><input id="nS" type="time" value="08:00" style="flex:1"><input id="nE" type="time" value="17:00" style="flex:1"></div>' +
    '<div style="margin-bottom:8px">' + days.map((lb, ix) => '<label style="margin-right:6px;font-size:12px"><input type="checkbox" class="wdC" value="' + ix + '" ' + (ix===d?"checked":"") + '> ' + lb + '</label>').join("") + '</div>' +
    '<select id="nRep" style="width:100%;padding:7px;margin-bottom:6px"><option value="">Einmalig</option><option value=" 🔁">🔁 Jede Woche</option></select>' +
    '<select id="nKat" style="width:100%;padding:7px;margin-bottom:8px">' + kats.map(k => '<option value="' + k.c + '">' + k.n + '</option>').join("") + '</select>' +
    '<button class="btn" style="width:100%" onclick="saveProT(' + d + ')">✓ Speichern</button></div>';
};

window.saveProT = function(defD){
  const tit = document.getElementById("nTit").value.trim();
  if(!tit) return;
  const s = document.getElementById("nS").value, e = document.getElementById("nE").value;
  const h1 = Number(s.split(":")[0]), h2 = Number(e.split(":")[0]);
  const rep = document.getElementById("nRep").value;
  const col = document.getElementById("nKat").value;
  const chks = document.querySelectorAll(".wdC:checked");
  const list = chks.length ? Array.from(chks).map(x => Number(x.value)) : [defD];
  list.forEach(ix => evs.push({d:ix, h:h1, dur:Math.max(h2-h1, 1), t:s + "-" + e + " " + tit + rep, c:col}));
  sv("o8_evs", evs); closeM(); vCal();
};
