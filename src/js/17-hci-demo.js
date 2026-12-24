/* ---------- HCI: before / after ---------- */
(() => { const st = $('.s-hci'); if (!st) return; const busy = new WeakSet();
  st.addEventListener('click', e => { const t = e.target.closest('button'); if (!t || t.disabled) return;
    const k = t.dataset.hci;
    if (k === 'pay' && !busy.has(t)) { busy.add(t); const o = t.textContent; t.setAttribute('aria-disabled', 'true'); t.innerHTML = '<span class="sp"></span>Paying…';
      setTimeout(() => { t.textContent = '✓ Paid ₹499'; }, 900); setTimeout(() => { t.textContent = o; t.removeAttribute('aria-disabled'); busy.delete(t); }, 2400); }
    else if (k === 'dl' && !busy.has(t)) { busy.add(t); const o = t.textContent; t.textContent = '✓ Saved to Downloads'; setTimeout(() => { t.textContent = o; busy.delete(t); }, 1500); }
    else if (k === 'book') { const er = t.parentElement.querySelector('.err'); er.hidden = false; setTimeout(() => { er.hidden = true; }, 2200); }
    else if (t.closest('.chips')) { const on = t.getAttribute('aria-pressed') !== 'true'; $$('.chips button', t.parentElement).forEach(b => b.setAttribute('aria-pressed', 'false')); t.setAttribute('aria-pressed', on); }
    else if (t.closest('.kr')) { const bg = t.parentElement.previousElementSibling; const b = bg.children[+t.dataset.k]; if (b) { b.classList.toggle('hot'); t.classList.toggle('hot'); } }
    else if (t.closest('.bg')) { t.parentElement.querySelector('i').classList.toggle('hot'); t.classList.toggle('hot'); } });
})();

