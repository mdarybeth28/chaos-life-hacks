/* Chaos Life Hacks reads display.
   Uses only the blog's existing GoatCounter counts. This file does not
   count a visit itself, and it adds nothing to the page unless
   GoatCounter returns a real count above zero. */
(function () {
  'use strict';

  var path = window.location.pathname || '/';
  var isPost = path.indexOf('/posts/') !== -1;
  var counterPath = isPost ? encodeURIComponent(path) : 'TOTAL';
  var url = 'https://chaoslifehacks.goatcounter.com/counter/' + counterPath + '.json';

  fetch(url, { credentials: 'omit' })
    .then(function (response) {
      if (!response.ok) return null;
      return response.json();
    })
    .then(function (data) {
      if (!data || typeof data.count !== 'string') return;

      var count = data.count.trim();
      if (!/^[0-9][0-9,.\u00a0 ]*$/.test(count)) return;

      var number = parseInt(count.replace(/[^0-9]/g, ''), 10);
      if (!isFinite(number) || number <= 0) return;

      var line = document.createElement('p');
      line.className = 'chaos-reads';
      line.style.cssText = 'text-align:center;font-size:14px;line-height:1.5;margin:12px 16px 4px;overflow-wrap:anywhere;';
      line.textContent = isPost
        ? '\uD83D\uDC9A ' + count + (number === 1 ? ' read so far' : ' reads so far')
        : '\uD83D\uDC9A ' + count + (number === 1 ? ' visit to my little blog so far' : ' visits to my little blog so far');

      var footer = document.querySelector('footer');
      (footer || document.body).appendChild(line);
    })
    .catch(function () {
      /* Stay hidden if GoatCounter counts are off or cannot load. */
    });
})();
