(() => {
 const root = document.querySelector('.connected-africa');
 if (!root) return;
 const stage = root.querySelector('#map-stage');
 const plane = root.querySelector('#map-plane');
 const depth = root.querySelector('#map-depth');
 const reset = root.querySelector('#map-reset');
 const hint = root.querySelector('#map-interaction-hint');
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
 const coarse = window.matchMedia('(pointer: coarse)');
 let depthEnabled = !reduced.matches;
 let frame = 0;
 const cities = {
  kigali: {name: 'Kigali', kicker: 'RWANDA · OUR BASE', copy: 'Our home and starting point. We work with organisations across Africa to turn ambition into useful technology.'},
  addis: {name: 'Addis Ababa', kicker: 'ETHIOPIA · COMMUNITY & IDEAS', copy: 'Inspired by Ethiopian talent and community. We believe useful knowledge and practical skills should travel beyond borders.'},
  nairobi: {name: 'Nairobi', kicker: 'KENYA · SHARED POSSIBILITY', copy: 'Local challenges deserve thoughtful solutions. Our vision connects African ambition with the tools and skills to build.'},
  lagos: {name: 'Lagos', kicker: 'NIGERIA · CREATIVE AMBITION', copy: 'Big ideas can start anywhere. We see technology as a way for people and organisations to create new possibilities.'},
  joburg: {name: 'Johannesburg', kicker: 'SOUTH AFRICA · COLLECTIVE PROGRESS', copy: 'Progress grows when knowledge is shared. Across Africa, our mission is to help people build with confidence.'}
 };
 function selectCity(key) {
  const city = cities[key];
  if (!city) return;
  root.querySelector('#map-city-country').textContent = city.kicker;
  root.querySelector('#map-city-name').textContent = city.name;
  root.querySelector('#map-city-copy').textContent = city.copy;
  root.querySelectorAll('[data-city]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.city === key)));
  root.querySelectorAll('[data-map-city]').forEach(marker => marker.classList.toggle('is-selected', marker.dataset.mapCity === key));
  root.querySelectorAll('[data-connection]').forEach(line => {
   line.classList.toggle('is-selected', line.dataset.connection === key);
   line.classList.toggle('is-muted', key !== 'kigali' && line.dataset.connection !== key);
  });
 }
 function paused() { return reduced.matches || document.body.classList.contains('motion-paused'); }
 function restoreAngle() {
  cancelAnimationFrame(frame);
  plane.style.setProperty('--map-rx', '12deg');
  plane.style.setProperty('--map-ry', '-9deg');
  plane.style.setProperty('--map-rz', '-2deg');
 }
 function syncMotion() {
  const still = paused();
  stage.classList.toggle('is-flat', !depthEnabled || still);
  depth.setAttribute('aria-pressed', String(depthEnabled && !still));
  depth.disabled = still;
  depth.title = still ? 'Enable motion to use the 3D view' : 'Toggle depth view';
  hint.textContent = still || !depthEnabled ? 'Choose a city to explore the connections.' : coarse.matches ? 'Tap a city to explore. Try the 3D view.' : 'Move over the map to tilt. Choose a city to explore.';
  restoreAngle();
 }
 root.querySelectorAll('[data-city]').forEach(button => button.addEventListener('click', () => selectCity(button.dataset.city)));
 root.querySelectorAll('[data-map-city]').forEach(marker => marker.addEventListener('click', () => selectCity(marker.dataset.mapCity)));
 stage.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !depthEnabled || paused()) return;
  const rect = stage.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2));
  const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2));
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
   plane.style.setProperty('--map-rx', `${8 - y * 7}deg`);
   plane.style.setProperty('--map-ry', `${x * 11}deg`);
   plane.style.setProperty('--map-rz', `${x * 2}deg`);
  });
 });
 stage.addEventListener('pointerleave', restoreAngle);
 depth.addEventListener('click', () => { depthEnabled = !depthEnabled; syncMotion(); });
 reset.addEventListener('click', () => { depthEnabled = !reduced.matches; selectCity('kigali'); syncMotion(); });
 reduced.addEventListener('change', () => { depthEnabled = !reduced.matches; syncMotion(); });
 coarse.addEventListener('change', syncMotion);
 new MutationObserver(syncMotion).observe(document.body, {attributes: true, attributeFilter: ['class']});
 syncMotion();
})();
