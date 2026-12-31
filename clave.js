(function () {
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:') return;
  var guardada = null;
  try { guardada = localStorage.getItem('clave_juegos'); } catch (e) {}
  if (guardada === '5953a645a26b5305699223e4d8c5f84861fb0546826b95f7c1cfcc3d71a0ccee') return;
  var base = new URL('.', document.currentScript.src).pathname;
  document.documentElement.style.display = 'none';
  location.replace(base + 'clave.html?volver=' + encodeURIComponent(location.pathname + location.search + location.hash));
})();
