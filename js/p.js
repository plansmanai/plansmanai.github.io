/* PLANSMAN 2026: the Get a price form. No server yet: it opens the visitor's own email with the answers filled in. */
(function () {
  var form = document.querySelector('form[data-mailto]');
  if (!form) return;
  var note = form.querySelector('.form-note');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements['Name'], email = form.elements['Email'];
    if (!name.value.trim() || !email.value.trim()) {
      note.hidden = false; note.textContent = 'Please add your name and email so we can reply.';
      (name.value.trim() ? email : name).focus();
      return;
    }
    var lines = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && el.value.trim()) lines.push(el.name + ': ' + el.value.trim());
    });
    var type = form.elements['Project type'].value;
    location.href = 'mailto:' + form.getAttribute('data-mailto') +
      '?subject=' + encodeURIComponent('Price request: ' + type) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    note.hidden = false;
    note.textContent = 'Your email app should open with the details filled in. If it does not, call or email us directly.';
  });
})();
