(() => {
  const control = document.querySelector('.language-switch');
  const key = 'lulu-cai.homepage.language';
  const current = document.documentElement.lang;
  const isHome = location.pathname.endsWith('/');
  const backOrReload = performance.getEntriesByType('navigation')[0]?.type;
  if (isHome && backOrReload !== 'back_forward') {
    try {
      if (localStorage.getItem(key) === 'en' && current !== 'en') {
        const target = new URL('en.html', location.href);
        target.search = location.search;
        target.hash = location.hash;
        location.replace(target.href);
        return;
      }
    } catch {
      // Explicit language links still work when storage is disabled.
    }
  }

  function updateTargets() {
    for (const link of control.querySelectorAll('a')) {
      const target = new URL(link.href);
      target.search = location.search;
      target.hash = location.hash;
      link.href = target.href;
    }
  }
  updateTargets();
  window.addEventListener('hashchange', updateTargets);
  window.addEventListener('pageshow', updateTargets);

  control.addEventListener('click', event => {
    const link = event.target.closest('a[hreflang]');
    if (!link || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    try {
      localStorage.setItem(key, link.hreflang);
    } catch {
      // Let normal link navigation continue.
    }
    if (link.hreflang === current) event.preventDefault();
  });
})();
