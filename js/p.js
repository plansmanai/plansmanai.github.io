/* PLANSMAN 2026: the Get pricing form. No server yet: it opens the visitor's own email with the answers filled in.
   His rules (5 Dec 2026): "i need either a phone number or email address, i need the project address, i need the
   project description". Nothing else is required. */
(function () {
  var form = document.querySelector('form[data-mailto]');
  if (!form) return;
  var note = form.querySelector('.form-note');
  var f = function (n) { return form.elements[n]; };
  var val = function (n) { return f(n).value.trim(); };
  function mark(n, bad) { if (bad) f(n).setAttribute('aria-invalid', 'true'); else f(n).removeAttribute('aria-invalid'); }

  function problems() {
    var out = [], phone = val('Phone'), email = val('Email');
    var phoneOk = phone.replace(/\D/g, '').length >= 10;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    mark('Phone', false); mark('Email', false);
    if (!phone && !email) { out.push(['Phone', 'a phone number or an email']); mark('Phone', true); mark('Email', true); }
    else {
      if (phone && !phoneOk) { out.push(['Phone', 'a full phone number with area code']); mark('Phone', true); }
      if (email && !emailOk) { out.push(['Email', 'an email that looks like name@example.com']); mark('Email', true); }
    }
    var addr = val('Project address'), desc = val('Project description');
    mark('Project address', !addr); if (!addr) out.push(['Project address', 'the project address']);
    mark('Project description', !desc); if (!desc) out.push(['Project description', 'a description of the project']);
    return out;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = problems();
    if (bad.length) {
      note.hidden = false; note.className = 'form-note bad';
      var words = bad.map(function (b) { return b[1]; });
      note.textContent = 'Please add ' + (words.length > 1 ? words.slice(0, -1).join(', ') + ' and ' + words[words.length - 1] : words[0]) + '.';
      f(bad[0][0]).focus();
      return;
    }
    var lines = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && el.value.trim()) lines.push(el.name + ': ' + el.value.trim());
    });
    location.href = 'mailto:' + form.getAttribute('data-mailto') +
      '?subject=' + encodeURIComponent('Price request: ' + val('Project address')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    note.hidden = false; note.className = 'form-note';
    note.textContent = 'Your email app should open with the details filled in. If it does not, call or email us directly.';
  });
  // once a field is fixed, its red mark goes as the visitor types
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true' && note.className.indexOf('bad') !== -1) problems();
  });
})();
