(function(){
  const st = document.createElement('style');
  st.textContent = `
    * { -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
    body { padding-bottom: 68px !important; background: #ffffff !important; }
    #mobDock { height: 64px !important; padding: 6px 0 12px !important; background: rgba(255,255,255,.96) !important; backdrop-filter: blur(12px); border-top: 1px solid #e2e8f0 !important; justify-content: space-around !important; overflow: hidden !important; }
    #mobDock button { font-size: 10px !important; gap: 3px !important; color: #64748b !important; min-width: 58px; }
    #mobDock button:first-child { color: #4f46e5 !important; }
    #fabPlus, #fabP { bottom: 78px !important; right: 16px !important; width: 54px !important; height: 54px !important; font-size: 28px !important; }
    @media (max-width: 820px) {
      #modal { align-items: flex-end !important; padding: 0 !important; }
      #modal > .box { width: 100vw !important; max-width: 100vw !important; border-radius: 22px 22px 0 0 !important; max-height: 88vh !important; padding: 18px 16px 28px !important; animation: slideUp .22s ease-out; }
      .btn { min-height: 44px !important; font-size: 14px !important; border-radius: 12px !important; }
      .ev { padding: 11px 12px !important; font-size: 13px !important; border-radius: 12px !important; }
    }
    @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  `;
  document.head.appendChild(st);

  setInterval(() => {
    const dk = document.getElementById('mobDock');
    if(dk && dk.children.length > 5){
      dk.innerHTML = '<button onclick="vCal()">📅<span>Kalender</span></button><button onclick="vPutz()">✨<span>Putzplan</span></button><button onclick="vTodo()">✅<span>To-dos</span></button><button onclick="vMedis()">💊<span>Medis</span></button><button onclick="augDrawer.style.display=\'block\'">☰<span>Mehr</span></button>';
    }
  }, 600);

  let sx = 0;
  document.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, {passive:true});
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if(Math.abs(dx) > 65 && document.getElementById('view').innerHTML.includes('24H')){
      olOff = dx < 0 ? Math.min(4, olOff + 1) : Math.max(0, olOff - 1);
      if(typeof vCal === 'function') vCal();
    }
  }, {passive:true});
})();
