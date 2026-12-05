(function () {
  var cfg = window.SITE_CONFIG || {};

  // Countdown
  var el = document.getElementById('countdown');
  var wedding = new Date('2027-04-17T15:00:00+02:00');
  function tick() {
    var ms = wedding - new Date();
    if (ms <= 0) { el.textContent = 'Idag gifter vi oss!'; return; }
    var days = Math.ceil(ms / 86400000);
    el.textContent = days === 1 ? 'I morgon är dagen här' : 'Om ' + days + ' dagar';
  }
  if (el) { tick(); setInterval(tick, 60000); }

  // Nav border on scroll
  var nav = document.querySelector('.nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Boon link
  var boon = document.getElementById('boon-link');
  if (boon) {
    if (cfg.boonUrl) { boon.href = cfg.boonUrl; }
    else { boon.removeAttribute('href'); boon.textContent = 'Länk kommer snart'; boon.setAttribute('aria-disabled', 'true'); }
  }

  // RSVP
  var form = document.getElementById('rsvp');
  var status = document.getElementById('form-status');
  var closed = document.getElementById('rsvp-closed');
  if (!form) return;

  if (cfg.rsvpDeadline && new Date() > new Date(cfg.rsvpDeadline)) {
    form.hidden = true; closed.hidden = false; return;
  }

  var extra = form.querySelector('[data-show-if-yes]');
  form.addEventListener('change', function () {
    var v = form.querySelector('input[name=kommer]:checked');
    extra.classList.toggle('hidden', !!(v && v.value.indexOf('Tyvärr') === 0));
  });

  function setStatus(msg, kind) { status.textContent = msg; status.className = 'form-status ' + (kind || ''); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('invalid'); });
    ['namn', 'epost'].forEach(function (n) {
      var i = form.elements[n];
      if (!i.value.trim() || (n === 'epost' && !/^\S+@\S+\.\S+$/.test(i.value))) { i.closest('.field').classList.add('invalid'); ok = false; }
    });
    var kommer = form.querySelector('input[name=kommer]:checked');
    if (!kommer) { form.querySelector('.choice').classList.add('invalid'); ok = false; }
    if (!ok) { setStatus('Fyll i namn, e-post och om du kommer.', 'err'); return; }

    var g = cfg.googleForm || {};
    if (!g.formId) { setStatus('Formuläret är inte kopplat ännu – försök igen lite senare.', 'err'); return; }

    var data = new URLSearchParams();
    Object.keys(g.fields).forEach(function (k) {
      var entry = g.fields[k]; if (!entry) return;
      var val = k === 'kommer' ? kommer.value : (form.elements[k] ? form.elements[k].value : '');
      data.append(entry, val);
    });

    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true; setStatus('Skickar …');
    fetch('https://docs.google.com/forms/d/e/' + g.formId + '/formResponse', {
      method: 'POST', mode: 'no-cors', body: data
    }).then(function () {
      form.reset();
      setStatus(kommer.value.indexOf('Ja') === 0
        ? 'Tack! Vi ser fram emot att fira med dig.'
        : 'Tack för att du svarade. Vi kommer att sakna dig!', 'ok');
    }).catch(function () {
      setStatus('Något gick fel. Försök igen, eller mejla oss.', 'err');
    }).finally(function () { btn.disabled = false; });
  });
})();
