(function() {
  var documentHost = document.location.href.split('/')[2];

  var isExternalLink = function(el) {
    var link = el.href;
    var linkHost = link.split('/')[2];

    return linkHost != documentHost && !link.indexOf('mailto:').length;
  };

  var links = document.getElementsByTagName('a');

  for (var i = links.length - 1; i >= 0; i--) {
    if ( isExternalLink(links[i]) ) {
      links[i].classList.add('link--external');
      links[i].setAttribute('target', '_blank');
    }
  }
})();

// Close any open nav dropdown when clicking elsewhere.
document.addEventListener('click', function(e) {
  Array.prototype.forEach.call(document.querySelectorAll('.nav-dropdown[open]'), function(d) {
    if (!d.contains(e.target)) d.removeAttribute('open');
  });
});

// Intro [more] toggle. The button stays hidden without JS, so the expanded
// text is simply not offered.
(function() {
  var toggle = document.querySelector('.about__more-toggle');
  if (!toggle) return;
  var more = document.getElementById(toggle.getAttribute('aria-controls'));

  toggle.hidden = false;
  toggle.addEventListener('click', function() {
    var expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.textContent = expanded ? '[more]' : '[less]';
    more.hidden = expanded;
  });
})();
