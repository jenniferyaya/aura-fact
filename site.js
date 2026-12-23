/* Shared navigation, footer clock, and copy-email control. */
(function () {
  var nav = document.getElementById('site-nav');
  var btn = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-menu');
  if (nav && btn && menu) {
    var links = menu.querySelectorAll('a');

    function openMenu() {
      nav.classList.add('nav-open');
      document.body.classList.add('nav-menu-open');
      btn.setAttribute('aria-label', 'Close menu');
      btn.setAttribute('aria-expanded', 'true');
      var first = menu.querySelector('a');
      if (first) first.focus();
    }

    function closeMenu(restoreFocus) {
      nav.classList.remove('nav-open');
      document.body.classList.remove('nav-menu-open');
      btn.setAttribute('aria-label', 'Open menu');
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) btn.focus();
    }

    btn.addEventListener('click', function () {
      if (nav.classList.contains('nav-open')) closeMenu(false);
      else openMenu();
    });

    links.forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('nav-open')) {
        closeMenu(true);
      }
    });
  }

  var clock = document.getElementById('footerTime');
  if (clock) {
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var tick = function () {
      var now = new Date();
      clock.textContent = 'UTC ' + pad(now.getUTCHours()) + ':' + pad(now.getUTCMinutes()) + ':' + pad(now.getUTCSeconds());
    };
    tick();
    setInterval(tick, 1000);
  }

  document.querySelectorAll('.footer-copy-btn').forEach(function (button) {
    var email = button.getAttribute('data-email') || 'jennifalanga@gmail.com';
    var timer = null;
    button.addEventListener('click', function () {
      var done = function () {
        button.classList.add('is-copied');
        button.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(function () {
          button.classList.remove('is-copied');
          button.textContent = 'Copy';
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function () {});
      }
    });
  });
})();
