/* ---------- The open card: the buttons come right after "Good for" and "Watch out", so the code is not below all the notes. The small card looks the same. ---------- */
$$('article.demo .meta').forEach(m => { const act = $('.cardact', m), top = $(':scope > .kx-pair', m) || $(':scope > .ua', m); if (act && top) top.after(act); });
