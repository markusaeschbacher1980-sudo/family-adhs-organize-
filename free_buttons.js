let btnEditOn = false;
let hiddenBtns = JSON.parse(localStorage.getItem('fa_hidden_btns') || '[]');
let movedBtns = JSON.parse(localStorage.getItem('fa_moved_btns') || '{}');

function getBtnKey(b){
  return b.id || ('btn_' + b.textContent.trim().slice(0, 18).replace(/\s+/g, '_'));
}

window.applyCustomBtnLayout = function(){
  document.querySelectorAll('button').forEach(b => {
    if(b.closest('#modal') || b.id === 'editModePill' || b.classList.contains('delBadge')) return;
    const key = getBtnKey(b);
    if(hiddenBtns.includes(key)){ b.style.display = 'none'; return; }
    if(movedBtns[key]){
      b.style.position = 'fixed';
      b.style.left = movedBtns[key].x + 'px';
      b.style.top = movedBtns[key].y + 'px';
      b.style.right = 'auto';
      b.style.bottom = 'auto';
      b.style.zIndex = '180';
    }
    const oldX = b.querySelector('.delBadge');
    if(oldX) oldX.remove();
    if(btnEditOn){
      b.style.outline = '2px dashed #4f46e5';
      const x = document.createElement('span');
      x.className = 'delBadge';
      x.textContent = '✕';
      x.style.cssText = 'position:absolute;top:-7px;right:-7px;background:#e11d48;color:#fff;width:18px;height:18px;line-height:18px;border-radius:50%;font-size:10px;font-weight:900;text-align:center;cursor:pointer;z-index:210';
      x.onclick = ev => {
        ev.preventDefault(); ev.stopPropagation();
        hiddenBtns.push(key);
        localStorage.setItem('fa_hidden_btns', JSON.stringify(hiddenBtns));
        b.style.display = 'none';
      };
      if(getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.appendChild(x);
    } else {
      b.style.outline = '';
    }
  });
};

window.toggleBtnEditMode = function(){
  btnEditOn = !btnEditOn;
  let pill = document.getElementById('editModePill');
  if(btnEditOn){
    if(!pill){
      pill = document.createElement('button'); pill.id = 'editModePill';
      pill.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);background:#16a34a;color:#fff;border:none;padding:9px 16px;border-radius:20px;font-weight:800;font-size:13px;z-index:9999;box-shadow:0 8px 20px rgba(0,0,0,.3);cursor:pointer';
      pill.textContent = '✓ Verschieben & Löschen beenden';
      pill.onclick = toggleBtnEditMode;
      document.body.appendChild(pill);
    }
  } else if(pill){ pill.remove(); }
  applyCustomBtnLayout();
};

let dragTarget = null, dragOffX = 0, dragOffY = 0;
function startDragBtn(e){
  if(!btnEditOn) return;
  const b = e.target.closest('button');
  if(!b || b.id === 'editModePill' || e.target.classList.contains('delBadge')) return;
  dragTarget = b;
  const pt = e.touches ? e.touches[0] : e;
  const rect = b.getBoundingClientRect();
  dragOffX = pt.clientX - rect.left;
  dragOffY = pt.clientY - rect.top;
}
function moveDragBtn(e){
  if(!dragTarget || !btnEditOn) return;
  e.preventDefault();
  const pt = e.touches ? e.touches[0] : e;
  const nx = Math.max(4, Math.min(window.innerWidth - 40, pt.clientX - dragOffX));
  const ny = Math.max(4, Math.min(window.innerHeight - 40, pt.clientY - dragOffY));
  dragTarget.style.position = 'fixed';
  dragTarget.style.left = nx + 'px';
  dragTarget.style.top = ny + 'px';
  dragTarget.style.right = 'auto';
  dragTarget.style.bottom = 'auto';
  dragTarget.style.zIndex = '180';
  movedBtns[getBtnKey(dragTarget)] = {x: Math.round(nx), y: Math.round(ny)};
}
function endDragBtn(){
  if(dragTarget){
    localStorage.setItem('fa_moved_btns', JSON.stringify(movedBtns));
    dragTarget = null;
  }
}
document.addEventListener('mousedown', startDragBtn);
document.addEventListener('mousemove', moveDragBtn);
document.addEventListener('mouseup', endDragBtn);
document.addEventListener('touchstart', startDragBtn, {passive:true});
document.addEventListener('touchmove', moveDragBtn, {passive:false});
document.addEventListener('touchend', endDragBtn);

(function(){
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('btnLayoutM')){
    const b1 = document.createElement('button'); b1.id = 'btnLayoutM'; b1.textContent = '🎛️ Buttons verschieben & löschen';
    b1.onclick = () => { drw.style.display = 'none'; toggleBtnEditMode(); };
    p.insertBefore(b1, p.lastElementChild);

    const b2 = document.createElement('button'); b2.id = 'btnResetM'; b2.textContent = '🔄 Alle Buttons wiederherstellen';
    b2.onclick = () => { localStorage.removeItem('fa_hidden_btns'); localStorage.removeItem('fa_moved_btns'); location.reload(); };
    p.insertBefore(b2, p.lastElementChild);
  }
  setTimeout(applyCustomBtnLayout, 400);
})();
