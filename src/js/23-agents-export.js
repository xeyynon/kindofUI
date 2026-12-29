/* ---------- For AI agents: the same facts, prompts and code the page shows, as data.
   llms.txt, patterns.json and /p/*.md are generated from this by scripts/agent-files.cjs, and checked against it. ---------- */
window.kindofui = {
  build: (() => { try { return JSON.parse($('#kui-builds').textContent)[0].n; } catch (_) { return null; } })(),
  export() {
    const SEC = { styles: 'Visual styles', layouts: 'Layouts', navigation: 'Navigation', interaction: 'Components and UX patterns', ai: 'AI patterns', honest: 'Honest data', charts: 'Charts', laws: 'UX laws', access: 'Accessibility and motion', approaches: 'Process and methods' };
    const split = c => { const i = c.indexOf('\n/* CSS */\n'), j = c.indexOf('\n/* JS */\n'); return { html: c.slice(c.indexOf('\n') + 1, i), css: c.slice(i + 11, j < 0 ? undefined : j), js: j < 0 ? '' : c.slice(j + 10) }; };
    const patterns = $$('article.demo').map(a => {
      const m = $('.meta', a), sl = (($('.seen', m) || {}).textContent || '').trim(), u = UA[a.id] || [];
      const o = { id: a.id, title: $('h3', m).firstChild.textContent.trim(), section: secOf(a).id, sectionName: SEC[secOf(a).id], description: ((factsFor(a).match(/^What it is: (.*)$/m) || [])[1] || (($('p:not(.seen):not(.ua)', m) || {}).textContent || '')).trim(), goodFor: u[0] || null, watchOut: u[1] || null, limits: u[2] || null, alsoCalled: (($('.kx-aka', m) || {}).textContent || '').replace(/^Also called:\s*/, '').trim() || null };
      o[/^Based on:/.test(sl) ? 'basedOn' : 'seenIn'] = sl.replace(/^(Seen in|Based on):\s*/, '');
      if (WRONG_USE[a.id]) o.wrongUse = wrongUse(a.id); o.useInstead = useInstead(a.id); o.forEveryone = forEveryone(a.id);
      o.sources = sourceData(a.id); o.sourceNote = srcNote(a.id) || null;
      o.realProduct = REAL[a.id] || null;
      o.browserSupport = baselineText(a.id) || null; o.webFeatures = (BL.cards || {})[a.id] || [];
      if (CARD_STATES[a.id]) o.states = stateRows(a.id);
      if (holdsFor(a.id)) o.holds = holdsFor(a.id);
      if (contrastFor(a.id)) o.textContrast = contrastFor(a.id);
      if (keysFor(a.id)) o.keys = keysFor(a.id);
      if (pairNote(a.id)) o.compareNote = pairNote(a.id); o.prompt = promptFor(a); o.code = split(codeFor($('.stage', a))); return o;
    });
    const tools = ($('#tools') || {})._agent || {}, cmp = ($('#compare') || {})._agent || {};
    const tree = n => n.q ? { question: n.q, answers: n.a.map(([label, next]) => ({ label, then: tree(next) })) } : { use: n.pick, why: n.why, pattern: n.id || null, ...(n.near && { closestPattern: n.near }), other: n.alt || null, ifYouPickTheOther: n.loss || null, pickTheOtherIf: n.when || null, sources: n.src.map(s => ({ name: s.name, url: s.url })) };
    return {
      name: 'kindofui', url: 'https://kindofui.suryapratik.dev/', build: this.build, baseline: { source: 'web-features', version: BL.version || null, released: BL.released || null }, patterns,
      decisions: (tools.topics || []).map(([id, title, node]) => ({ id, title, start: tree(node) })),
      uxAudit: (tools.audit || []).map(([group, items]) => ({ group, checks: items.map(([id, check]) => ({ check, pattern: id })) })),
      compare: { styles: Object.values(cmp.styles || {}), screens: cmp.screens || [] }
    };
  }
};

})();
</script>
