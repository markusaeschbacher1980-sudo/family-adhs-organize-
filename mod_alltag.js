let td = ld("o8_td", ["Turnzeug bereitstellen", "10 Min. Küche aufräumen", "Rezept einlösen"]);
let meds = ld("o8_meds", [{n:"ADHS-Medi 30mg", t:"07:30", v:24}, {n:"Magnesium Abend", t:"21:00", v:18}]);
let alarms = ld("o8_al", [{t:"07:30", l:"💊 ADHS-Medi einnehmen"}, {t:"08:30", l:"✨ Montagmorgen Putzplan"}]);

function vTodo(){
  document.getElementById("view").innerHTML = '<div class="box" style="max-width:660px;margin:0 auto"><h3>✅ ADHS To-dos & Einkauf</h3><br>' +
    '<button class="btn" onclick="let x=prompt(\'Neue Aufgabe:\');if(x){td.push(x);sv(\'o8_td\',td);vTodo()}">+ Aufgabe</button><br><br>' +
    td.map((x,i) => '<div class="ev"><span>' + x + '</span><button class="btn-g" onclick="td.splice(' + i + ',1);sv(\'o8_td\',td);vTodo()">✓</button></div>').join("") + '</div>';
}

function vMedis(){
  document.getElementById("view").innerHTML = '<div class="box" style="max-width:660px;margin:0 auto"><h3>💊 Medikamente & Vorrat</h3><br>' +
    '<button class="btn" onclick="let n=prompt(\'Medikament & Dosis:\');if(n){meds.push({n,t:\'08:00\',v:30});sv(\'o8_meds\',meds);vMedis()}">+ Neues Medi</button><br><br>' +
    meds.map((m,i) => '<div class="ev" style="border-color:' + (m.v<=5?"#e11d48":"#16a34a") + '"><div><b>💊 ' + m.n + ' (' + m.t + ')</b><div style="font-size:12px">Vorrat: ' + m.v + ' Stk.</div></div>' +
      '<div><button class="btn" style="background:#16a34a" onclick="meds[' + i + '].v--;sv(\'o8_meds\',meds);vMedis()">✓ Genommen</button> <button class="btn-g" onclick="meds[' + i + '].v+=30;sv(\'o8_meds\',meds);vMedis()">+30</button></div></div>').join("") + '</div>';
}

function vWecker(){
  document.getElementById("view").innerHTML = '<div class="box" style="max-width:660px;margin:0 auto"><h3>⏰ Wecker & Erinnerungen</h3><br>' +
    '<button class="btn" onclick="const t=prompt(\'Uhrzeit:\',\'08:00\'),l=prompt(\'Titel:\');if(t&&l){alarms.push({t,l});sv(\'o8_al\',alarms);vWecker()}">+ Neuer Wecker</button><br><br>' +
    alarms.map((a,i) => '<div class="ev"><b>⏰ ' + a.t + ' – ' + a.l + '</b><button class="btn-g" onclick="alarms.splice(' + i + ',1);sv(\'o8_al\',alarms);vWecker()">✕</button></div>').join("") + '</div>';
}

function vWissen(tab="adhs", q=""){
  const rows = tab === "adhs" ? [
    ["⏱ 5-Minuten-Regel", "Timer auf 5 Minuten stellen und genau 5 Teile wegräumen."],
    ["💊 Rebound am Abend", "30 Min. vor Wirkungs-Ende Protein-Snack (Quark, Nüsse) essen."],
    ["🌊 Gefühlssturm", "Ruhig bleiben, Reize dimmen, erst nach dem Sturm besprechen."],
    ["🇨🇭 Anlaufstellen CH", "elpos Schweiz (elpos.ch) & UPD Bern ADHS-Sprechstunde (upd.ch)."]
  ] : [
    ["🍝 One-Pot-Pasta (15 Min.)", "Teigwaren, Cherrytomaten, Mozzarella, Basilikum"],
    ["🧀 Älplermagronen (20 Min.)", "Hörnli, Kartoffeln, Reibkäse, Rahm, Apfelmus"],
    ["🍳 Rösti-Pfanne (15 Min.)", "Fertig-Rösti, Eier, Schnittlauch, Salat"]
  ];
  let h = '<div class="box" style="max-width:680px;margin:0 auto"><h3>📚 Ratgeber & Rezepte</h3><br>' +
    '<div style="display:flex;gap:6px;margin-bottom:10px"><button class="' + (tab==="adhs"?"btn":"btn-g") + '" onclick="vWissen(\'adhs\')">🧠 ADHS & Schweiz</button><button class="' + (tab==="rez"?"btn":"btn-g") + '" onclick="vWissen(\'rez\')">🛒 Blitzrezepte</button></div>' +
    '<input value="' + q + '" oninput="vWissen(\'' + tab + '\',this.value)" placeholder="🔍 Suchen..." style="width:100%;padding:8px;margin-bottom:10px">';
  rows.filter(r => (r[0]+r[1]).toLowerCase().includes(q.toLowerCase())).forEach(r => {
    h += '<div class="ev"><div><b>' + r[0] + '</b><div style="font-size:12px">' + r[1] + '</div></div>' + (tab==="rez" ? '<button class="btn" onclick="td.push(\'Einkauf: ' + r[1] + '\');sv(\'o8_td\',td);alert(\'✓ In To-dos!\')">+ Einkauf</button>' : '') + '</div>';
  });
  document.getElementById("view").innerHTML = h + '</div>';
}

function vWetter(m="dry"){
  const w = {dry:{t:"3°C",d:"Trocken in Köniz",i:["🧥 Winterjacke","🧣 Mütze & Schal","👢 Winterstiefel"]},rain:{t:"4°C",d:"Regen in Köniz",i:["🧥 Regenjacke","☔ Regenhose","👢 Stiefel"]},snow:{t:"-1°C",d:"Schnee in Köniz",i:["🧥 Skijacke","🧤 Handschuhe","👢 Schneestiefel"]}}[m];
  document.getElementById("view").innerHTML = '<div class="box" style="max-width:660px;margin:0 auto"><h3>🌤️ Köniz (' + w.t + ')</h3><br>' +
    '<button class="btn-g" onclick="vWetter(\'dry\')">⛅ Trocken</button> <button class="btn-g" onclick="vWetter(\'rain\')">🌧️ Regen</button> <button class="btn-g" onclick="vWetter(\'snow\')">❄️ Schnee</button><br><br>' +
    '<div class="ev" style="display:block"><b>' + w.d + ' – Kleider-Check Tochter:</b><br><br>' + w.i.map(x => '<label style="display:block;margin-top:4px"><input type="checkbox"> ' + x + '</label>').join("") + '</div></div>';
}
