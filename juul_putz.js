let putzList = JSON.parse(localStorage.getItem('fa_pt_c1')) || [
  {r:'1. Vorbereitung (20m)', t:'Stoßlüften & Reiniger einwirken lassen', ok:false},
  {r:'2. Beide Bäder (50m)', t:'Spiegel, Dusche, Waschbecken, WC & Handtücher', ok:false},
  {r:'3. Küche (40m)', t:'Schränke, Herd, Arbeitsfläche, Spüle & Esstisch', ok:false},
  {r:'4. Wohn-/Schlafzimmer (30m)', t:'Staubwischen, Betten/Kissen & Türklinken', ok:false},
  {r:'5. Böden & Abschluss (40m)', t:'Staubsaugen, feucht wischen & Müll rausbringen', ok:false}
];
function savePutzC(){ localStorage.setItem('fa_pt_c1', JSON.stringify(putzList)); }
let ptEdit = false;

window.vPutz = function(){
  const ok = putzList.filter(x=>x.ok).length;
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>✨ Individueller Putzplan ('+ok+'/'+putzList.length+')</h3><div style="display:flex;gap:5px"><button class="btn" style="background:'+(ptEdit?'#16a34a':'#0284c7')+'" onclick="ptEdit=!ptEdit;vPutz()">'+(ptEdit?'✓ Fertig':'✎ Gestalten')+'</button><button class="btn" onclick="let r=prompt(\'Raum & Zeit:\'),t=prompt(\'Aufgabe:\');if(r&&t){putzList.push({r,t,ok:false});savePutzC();vPutz()}">+ Schritt</button></div></div>';
  putzList.forEach((p, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:6px"><label style="display:flex;gap:8px;cursor:pointer;flex:1"><input type="checkbox" '+(p.ok?'checked':'')+' onchange="putzList['+i+'].ok=!putzList['+i+'].ok;savePutzC();vPutz()"><span><b>'+p.r+':</b> '+p.t+'</span></label>'+(ptEdit?'<button class="btn" style="padding:3px 7px;background:#e11d48" onclick="putzList.splice('+i+',1);savePutzC();vPutz()">🗑️</button>':'')+'</div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

const juulTips = [
  {k:'💛 Jesper Juul: Gleichwürdigkeit', v:'Kinder sind gleichwertige Menschen – wir übernehmen die Führung ruhig und klar, ohne von oben herab zu schimpfen.'},
  {k:'🗣️ Jesper Juul: Persönliche Ich-Sprache', v:'Sage «Ich brauche jetzt 10 Minuten Ruhe» statt «Du bist immer so laut!» – das verhindert sofort Abwehr und Machtkämpfe.'},
  {k:'🛑 Jesper Juul: Das Nein des Kindes', v:'Ein Nein des Kindes ist kein Angriff, sondern ein Ja zu seinen eigenen Grenzen. Kurz durchatmen, Gefühle anerkennen, dann gemeinsam eine Lösung finden.'},
  {k:'🤝 Jesper Juul: Verantwortung & Vertrauen', v:'Traue deinem Kind eigene Lösungen zu (z. B. beim Packen oder Aufräumen) und begleite es, statt alles abzunehmen.'}
];

const origWissen = window.vWissen;
window.vWissen = function(q=''){
  if(typeof origWissen === 'function') origWissen(q);
  const box = document.querySelector('#view .box');
  if(!box || document.getElementById('juulBox')) return;
  const d = document.createElement('div'); d.id = 'juulBox'; d.style.marginTop = '12px';
  d.innerHTML = '<h4 style="margin-bottom:6px;color:#b45309">💛 Elternratgeber nach Jesper Juul</h4>' + juulTips.filter(x=>(x.k+x.v).toLowerCase().includes(q.toLowerCase())).map(x=>'<div class="ev" style="background:#fef3c7;border-color:#d97706"><b>'+x.k+':</b> '+x.v+'</div>').join('');
  box.appendChild(d);
};
