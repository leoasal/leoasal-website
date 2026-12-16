// Zeigt Elemente mit data-release erst ab diesem Zeitpunkt; iframes laden erst dann.
document.querySelectorAll('[data-release]').forEach(function (el) {
  if (Date.now() < Date.parse(el.dataset.release)) return;
  el.hidden = false;
  el.querySelectorAll('iframe[data-src]').forEach(function (f) {
    if (!f.closest('[hidden]')) f.src = f.dataset.src;
  });
});
