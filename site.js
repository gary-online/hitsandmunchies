/* Hits & Munchies — deals page filter */
(function () {
  var pills = document.querySelectorAll('.filter-pill');
  var cards = document.querySelectorAll('.deal-card');
  if (!pills.length) return;
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');
      var f = pill.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = f === 'All' || card.getAttribute('data-tag') === f;
        card.classList.toggle('hidden', !show);
      });
    });
  });
})();
