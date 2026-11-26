/* Progressive enhancements only: the entire site works without JavaScript. */
(function () {
  'use strict';

  var root = document.documentElement;
  var themeButton = document.querySelector('.theme-toggle');
  var themes = ['system', 'light', 'dark'];
  var theme = 'dark';
  // Some browsers block localStorage on file://. The site still works then.
  try {
    var savedTheme = localStorage.getItem('ohad-ember-theme');
    if (themes.indexOf(savedTheme) !== -1) theme = savedTheme;
  } catch (error) { /* Fall back to the operating system preference. */ }

  function applyTheme() {
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    var next = themes[(themes.indexOf(theme) + 1) % themes.length];
    themeButton.querySelector('.theme-label').textContent = theme === 'system' ? 'Auto' : theme.charAt(0).toUpperCase() + theme.slice(1);
    themeButton.setAttribute('aria-label', 'Color theme: ' + theme + '. Switch to ' + next + '.');
    themeButton.title = 'Color theme: ' + theme + '. Switch to ' + next + '.';
  }

  if (themeButton) {
    applyTheme();
    themeButton.hidden = false;
    themeButton.addEventListener('click', function () {
      theme = themes[(themes.indexOf(theme) + 1) % themes.length];
      applyTheme();
      try { localStorage.setItem('ohad-ember-theme', theme); } catch (error) { /* Optional persistence. */ }
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  var copyButton = document.querySelector('.copy-email');
  var emailLink = document.querySelector('.email-link');
  var copyStatus = document.querySelector('.copy-status');

  // Read the address from HTML, so it only needs to be edited there.
  function fallbackCopy(address) {
    var field = document.createElement('textarea');
    field.value = address;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    var copied = false;
    try {
      field.select();
      copied = document.execCommand('copy');
    } catch (error) { /* Offer manual copying below. */ }
    field.remove();
    copyButton.focus({ preventScroll: true });
    return copied;
  }

  if (copyButton && emailLink && copyStatus) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', async function () {
      var address = emailLink.getAttribute('href').replace(/^mailto:/i, '').split('?')[0];
      var copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(address);
          copied = true;
        }
      } catch (error) { /* Try the file-compatible fallback. */ }
      if (!copied) copied = fallbackCopy(address);
      copyStatus.textContent = copied ? 'Email address copied.' : 'Please select and copy the email address above.';
    });
  }

  if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section-content, .project-card, .press-card, .contact').forEach(function (section, index) {
      if (section.classList.contains('press-card')) section.style.setProperty('--reveal-delay', ((index % 3) * 90) + 'ms');
      // Keep in-view content visible immediately, including on restored scroll positions.
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        section.classList.add('reveal-ready');
        observer.observe(section);
      }
    });
  }
  // Mark the current section as its chapter enters view.
  if ('IntersectionObserver' in window) {
    var chapterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          document.querySelectorAll('.site-header nav a').forEach(function (link) {
            if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach(function (section) { chapterObserver.observe(section); });
  }
}());
