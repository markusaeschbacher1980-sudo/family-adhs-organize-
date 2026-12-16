setInterval(() => {
  const p = document.getElementById('pnl');
  if(!p) return;
  Array.from(p.querySelectorAll('button')).forEach(b => {
    if(b.textContent.includes('Wo ist was') && b.id !== 'trueWiwBtn') b.remove();
  });
  if(!document.getElementById('trueWiwBtn')){
    const b = document.createElement('button');
    b.id = 'trueWiwBtn';
    b.textContent = '🧭 Wo ist was? (Suche & Ablage)';
    b.onclick = () => {
      drw.style.display = 'none';
      if(typeof vWoIstWas === 'function') vWoIstWas('');
    };
    p.insertBefore(b, p.children[1]);
  }
}, 500);
