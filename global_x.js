setInterval(() => {
  document.querySelectorAll('#modal .box > div:first-child, #swModal .box > div:first-child, #mdModal .box > div:first-child, #pm .box > div:first-child').forEach(hdr => {
    const btn = hdr.querySelector('button');
    if(btn && btn.textContent.includes('✕') && hdr.firstElementChild !== btn){
      hdr.style.justifyContent = 'flex-start';
      hdr.style.gap = '10px';
      btn.className = 'xbtn';
      hdr.prepend(btn);
    }
  });

  const boxes = document.querySelectorAll('#view > .box');
  if(boxes.length === 1 && !document.getElementById('mainCloseX')){
    const box = boxes.item(0);
    const hdr = box.querySelector('h3');
    if(hdr){
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:10px';
      const x = document.createElement('button');
      x.id = 'mainCloseX';
      x.className = 'xbtn';
      x.textContent = '✕';
      x.title = 'Fenster schliessen (zurück zum Kalender)';
      x.onclick = () => vCal();
      hdr.parentNode.insertBefore(wrap, hdr);
      wrap.appendChild(x);
      wrap.appendChild(hdr);
    }
  }
}, 150);
