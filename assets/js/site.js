/* مطاعم دار المندي — language switching + small page behaviour.
   Plain deferred script: no modules, so the file also works from file://. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'darmandi-lang';
  var toggle = document.getElementById('langToggle');

  var META = {
    ar: {
      title: 'دار المندي — مندي ومظبي في الرياض',
      desc: 'دار المندي في الرياض. دجاج مندي ومظبي ومقلقل ومضغوط وشواية، ولحم مندي ومظبي وحبيس، وأرز بشاور وحضرمي. صفحة نموذج لعرض التصميم.',
      label: 'تبديل اللغة إلى الإنجليزية'
    },
    en: {
      title: 'Dar Al-Mandi — mandi and madhbi in Riyadh',
      desc: 'Dar Al-Mandi, Riyadh. Mandi, madhbi, mugalgal, pressure-cooked and grilled chicken; mandi, madhbi, habeess lamb; four rices. Design template.',
      label: 'Switch language to Arabic'
    }
  };

  var copyNodes = null;

  function collect() {
    if (!copyNodes) copyNodes = document.querySelectorAll('[data-ar][data-en]');
    return copyNodes;
  }

  function apply(lang) {
    var isEn = lang === 'en';

    root.lang = isEn ? 'en' : 'ar';
    root.dir = isEn ? 'ltr' : 'rtl';
    root.classList.toggle('lang-en', isEn);

    var nodes = collect();
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = isEn ? el.getAttribute('data-en') : el.getAttribute('data-ar');
      if (value !== null) el.textContent = value;
    }

    var m = META[isEn ? 'en' : 'ar'];
    document.title = m.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', m.desc);

    if (toggle) {
      toggle.setAttribute('aria-label', m.label);
      var target = toggle.querySelector('.lang-target');
      if (target) target.textContent = isEn ? 'ع' : 'EN';
    }

    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  // The <head> script already set lang/dir before paint; sync the copy to match.
  apply(root.lang === 'en' ? 'en' : 'ar');

  if (toggle) {
    toggle.addEventListener('click', function () {
      apply(root.lang === 'en' ? 'ar' : 'en');
    });
  }

  // Sticky category bar gets a hairline only once it is actually stuck.
  var catNav = document.querySelector('.cat-nav');
  if (catNav && 'IntersectionObserver' in window) {
    var sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    catNav.parentNode.insertBefore(sentinel, catNav);
    new IntersectionObserver(function (entries) {
      catNav.classList.toggle('is-stuck', !entries[0].isIntersecting);
    }, { rootMargin: '0px' }).observe(sentinel);
  }
})();
