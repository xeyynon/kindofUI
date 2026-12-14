/* ---------- Visual styles ---------- */
// 3D card tilt
(() => { const st = $('.s-3d'), cd = $('.s-3d .cd'); if (!st) return;
  st.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    cd.style.transform = `rotateX(${(-y * 34).toFixed(1)}deg) rotateY(${(x * 40).toFixed(1)}deg)`; cd.style.setProperty('--gx', ((x + .5) * 100).toFixed(0) + '%'); });
  st.addEventListener('pointerleave', () => { cd.style.transform = ''; cd.style.removeProperty('--gx'); });
})();

