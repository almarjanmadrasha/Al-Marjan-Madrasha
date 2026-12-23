document.addEventListener('DOMContentLoaded', function () {
  var filter = document.getElementById('notice-search');
  if (filter) {
    filter.addEventListener('input', function () {
      var q = filter.value.toLowerCase();
      document.querySelectorAll('[data-notice-item]').forEach(function (el) {
        var txt = (el.textContent || '').toLowerCase();
        el.style.display = !q || txt.indexOf(q) !== -1 ? '' : 'none';
      });
    });
  }
});
