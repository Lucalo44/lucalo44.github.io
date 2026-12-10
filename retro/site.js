// Tag filters + image lightbox (shared by both themes)
(function () {
  document.querySelectorAll('.filters').forEach(function (bar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-tag]');
      if (!b) return;
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var tag = b.getAttribute('data-tag');
      cards.forEach(function (c) {
        c.hidden = !!tag && c.getAttribute('data-tags').split('|').indexOf(tag) === -1;
      });
    });
  });
  var box = document.querySelector('.lightbox');
  if (!box) return;
  var big = box.querySelector('img');
  document.addEventListener('click', function (e) {
    var img = e.target.closest('.prose figure img');
    if (img) { big.src = img.currentSrc || img.src; box.hidden = false; return; }
    if (!box.hidden && (e.target === box || e.target.closest('.lightbox button') || e.target === big)) { box.hidden = true; big.removeAttribute('src'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.hidden = true; } });
})();
