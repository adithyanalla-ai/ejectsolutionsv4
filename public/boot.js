// Runs before first paint. Adds `js`, and `motion` only when the visitor has not asked for reduced motion.
(function () {
  var c = document.documentElement.classList;
  c.add('js');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) c.add('motion');
})();
