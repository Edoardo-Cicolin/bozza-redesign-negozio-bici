/* Menu a tendina "con intenzione", uguale su tutte le pagine (home, scheda, catalogo).
   - si apre quando il mouse arriva su una voce;
   - resta aperto se il mouse esce per poco: si chiude dopo CLOSE ms fuori dal menu;
   - passa a un'altra voce solo se il mouse ci si ferma (SWITCH ms): attraversarla
     in diagonale per raggiungere il pannello aperto non lo cambia;
   - si chiude subito con un click su un link del menu o con Esc.
   Ascolta sul documento, quindi funziona anche col menu scritto dopo il caricamento (catalogo).
   Senza questo script resta il comportamento solo CSS (:hover). */
(() => {
  const OPEN = 60, SWITCH = 220, CLOSE = 420;
  document.documentElement.classList.add('mmjs');
  let cur = null, openT, closeT, closing = false;
  const stopClose = () => { clearTimeout(closeT); closing = false; };
  const show = m => { clearTimeout(openT); stopClose(); if (cur && cur !== m) cur.classList.remove('open'); cur = m; m.classList.remove('shut'); m.classList.add('open'); };
  const hide = () => { clearTimeout(openT); stopClose(); if (cur) cur.classList.remove('open'); cur = null; };
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const m = e.target.closest('.mm');
    clearTimeout(openT);
    if (m && m === cur) { stopClose(); return; }                                   // dentro il menu aperto (voce o pannello)
    if (m) { stopClose(); openT = setTimeout(() => show(m), cur ? SWITCH : OPEN); return; } // su un'altra voce
    if (cur && !closing) { closing = true; closeT = setTimeout(hide, CLOSE); }     // fuori dal menu
  });
  document.addEventListener('click', e => { if (e.target.closest('.mm a')) { hide(); document.activeElement && document.activeElement.blur(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
})();

// Il menu mobile chiuso non deve ricevere il focus da tastiera.
(() => {
  const panel = document.getElementById('drawer');
  const trigger = document.getElementById('openMenu');
  const close = document.getElementById('closeMenu');
  if (!panel || !trigger || !close) return;
  trigger.setAttribute('aria-controls', panel.id);
  function sync() {
    const open = panel.classList.contains('open');
    panel.inert = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (open) close.focus();
  }
  sync();
  new MutationObserver(sync).observe(panel, {attributes:true, attributeFilter:['class']});
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!panel.inert) close.click();
    else document.querySelector('.side.open #fClose')?.click();
  });
  close.addEventListener('click', () => trigger.focus());
})();

// Schede tecniche condivise fra pagina Reacto e catalogo dinamico.
(() => {
  function prepareTabs() {
    const list = document.getElementById('tabs');
    if (!list || list.hasAttribute('role')) return;
    const tabs = [...list.querySelectorAll('button[data-t]')];
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Dettagli prodotto');
    for (const tab of tabs) {
      const panel = document.getElementById(tab.dataset.t);
      if (!panel) continue;
      tab.id = 'tab-' + panel.id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
    }
    function sync() {
      for (const tab of tabs) {
        const selected = tab.classList.contains('on');
        tab.tabIndex = selected ? 0 : -1;
        tab.setAttribute('aria-selected', String(selected));
      }
    }
    sync();
    new MutationObserver(sync).observe(list, {subtree:true, attributes:true, attributeFilter:['class']});
    list.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const next = {ArrowLeft:index-1, ArrowRight:index+1, Home:0, End:tabs.length-1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = tabs[(next + tabs.length) % tabs.length];
      target.focus();
      target.click();
    });
  }
  prepareTabs();
  const app = document.getElementById('app');
  if (app) new MutationObserver(prepareTabs).observe(app, {childList:true});
})();
