(function(){
  const st = document.createElement('style');
  st.textContent = `
    html, body { max-width: 100vw; overflow-x: hidden; -webkit-tap-highlight-color: transparent; }
    input, select, textarea { font-size: 16px !important; border-radius: 10px; }
    @media (max-width: 768px) {
      .nav { padding: 8px 10px; gap: 5px; overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch; }
      .nav button { flex: 0 0 auto; min-height: 38px; padding: 6px 11px; font-size: 12px; }
      .main { flex-direction: column !important; padding: 8px; gap: 8px; overflow-y: auto; }
      #miniCalSide { flex: none !important; max-width: 100% !important; width: 100% !important; padding: 10px !important; }
      .box { padding: 11px; border-radius: 15px; overflow-x: auto; -webkit-overflow-scrolling: touch; }
      #modal > .box { width: 94vw !important; max-width: 94vw !important; max-height: 86vh; overflow-y: auto; }
    }
  `;
  document.head.appendChild(st);
})();
