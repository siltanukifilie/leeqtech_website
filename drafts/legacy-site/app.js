const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open); });
navigation.addEventListener('click', e => { if(e.target.closest('a')) {menu.setAttribute('aria-expanded','false');navigation.classList.remove('open');} });
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');navigation.classList.remove('open');}});
// Hash routes keep each menu destination separate, including direct links and history.
const pageSections = [...document.querySelectorAll('main > section')];
function showPage(hash = location.hash, focus = false) {
 const id = hash.replace(/^#/, '') || 'home';
 const target = document.getElementById(id);
 const section = target?.closest('main > section');
 const page = section?.id || 'home';
 pageSections.forEach(item => {
  item.hidden = page === 'home'
   ? false
   : item !== section;
 });
 menu.setAttribute('aria-expanded', 'false');
 navigation.classList.remove('open');
 document.querySelectorAll('#navigation a, .footer-nav a').forEach(link => {
  if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
 });
 document.title = page === 'home' ? 'LeeqTech' : `${page.charAt(0).toUpperCase() + page.slice(1)} | LeeqTech`;
 window.scrollTo({top: 0, behavior: 'instant'});
 const destination = section && target !== section ? target : section?.querySelector('h1, h2');
 if (focus && destination) {
  destination.setAttribute('tabindex', '-1');
  destination.focus({preventScroll: true});
 }
 if (section && target !== section) target.scrollIntoView({block: 'start', behavior: 'instant'});
 document.dispatchEvent(new Event('leeq:pagechange'));
}
document.addEventListener('click', event => {
 const link = event.target.closest('a[href^="#"]');
 if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
 const hash = link.getAttribute('href');
 if (hash === '#main') {
  event.preventDefault();
  window.scrollTo({top: 0, behavior: 'smooth'});
  return;
 }
 const target = document.getElementById(hash.slice(1));
 if (hash !== '#' && !target?.closest('main > section')) return;
 event.preventDefault();
 const route = hash === '#' ? '#home' : hash;
 if (location.hash !== route) history.pushState(null, '', route);
 showPage(route, true);
});
window.addEventListener('hashchange', () => showPage());
window.addEventListener('popstate', () => showPage());
showPage();
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => { document.querySelector('select[name="service"]').value = link.dataset.service; }));
const form = document.querySelector('#enquiry-form');
const status = document.querySelector('#form-status');
const config = window.LEEQ_CONFIG || {};
let widget;
if(config.contactEndpoint && config.turnstileSiteKey) {
 window.onTurnstileReady = () => {widget=window.turnstile.render('#captcha',{sitekey:config.turnstileSiteKey,theme:'dark'});};
 const script=document.createElement('script'); script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileReady&render=explicit'; script.async=true;script.onerror=()=>{status.textContent='Verification could not load. Please check your connection and reload.';};document.head.append(script);
} else {status.textContent='Enquiries will open soon.';}
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(!config.contactEndpoint || !config.turnstileSiteKey){status.textContent='Your enquiry has not been sent. The contact service is not connected yet.';return;}
 const data=Object.fromEntries(new FormData(form));
 const token=window.turnstile?.getResponse(widget);
 if(!token){status.textContent='Please complete the verification before sending.';return;}
 const button=form.querySelector('button[type="submit"]');button.disabled=true;status.textContent='Sending your enquiry…';
 try {
  const response=await fetch(config.contactEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,consent:data.consent==='on',token}),signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error('Unable to send');
  form.reset();status.textContent='Thank you. Your enquiry has been received by LeeqTech.';
 } catch {status.textContent='We could not confirm delivery. Please try again later. Your message is still here.';}
 finally{button.disabled=false;window.turnstile?.reset(widget);}
});

// Small, user-controlled visual demonstrations; no fabricated live metrics.
const pathways={
 automation:['A new request','Capture information once.','A smarter workflow','Route, organise and connect.','Your team, in sync','Less repetition. More focus.','From disconnected tasks to a connected way of working.'],
 data:['Your data sources','Bring scattered data together.','A dependable pipeline','Clean, transform and organise.','A clearer picture','Insights ready for decisions.','Turn separate sources into a useful, shared view.'],
 ai:['Your team’s knowledge','Start with trusted information.','An intelligent assistant','Find, summarise and explain.','Answers in context','Help people move forward.','Connect people to the knowledge they need, when they need it.']
};
const fields=['pipe-input','pipe-input-copy','pipe-engine','pipe-engine-copy','pipe-output','pipe-output-copy','demo-caption'];
document.querySelectorAll('[data-pathway]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-pathway]').forEach(b=>{const active=b===button;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
 fields.forEach((id,i)=>document.getElementById(id).textContent=pathways[button.dataset.pathway][i]);
}));
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const motionButton=document.querySelector('.motion-toggle');
function setMotion(paused){document.body.classList.toggle('motion-paused',paused);motionButton.setAttribute('aria-pressed',String(paused));motionButton.setAttribute('aria-label',paused?'Resume animations':'Pause animations');motionButton.innerHTML=paused?'▶ <span>Resume motion</span>':'Ⅱ <span>Pause motion</span>';document.querySelectorAll('.scene-lines').forEach(svg=>paused?svg.pauseAnimations():svg.unpauseAnimations());document.dispatchEvent(new Event('leeq:motionchange'));}
motionButton.addEventListener('click',()=>setMotion(!document.body.classList.contains('motion-paused')));
setMotion(reducedMotion.matches);
reducedMotion.addEventListener('change',e=>setMotion(e.matches));
if(!reducedMotion.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:0.08});
 document.querySelectorAll('.service,.demo-shell,.development,.about-grid').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});
}

// Service slides play automatically; Pause and keyboard focus keep visitors in control.
const carousel = document.querySelector('.service-carousel');
if (carousel) {
 const slides = [...carousel.querySelectorAll('.service-slide')];
 const selectors = [...carousel.querySelectorAll('[data-slide]')];
 const rotation = carousel.querySelector('.photo-rotation');
 const counter = carousel.querySelector('.photo-count');
 const announcement = carousel.querySelector('.carousel-status');
 const home = document.querySelector('#home');
 let current = 0;
 let timer;
 let userPaused = false;
 let focusPaused = false;
 let inView = !('IntersectionObserver' in window);
 const motionStopped = () => reducedMotion.matches || document.body.classList.contains('motion-paused');
 const rotationStopped = () => userPaused || focusPaused || motionStopped();
 const canRotate = () => !rotationStopped() && inView && !document.hidden && !home.hidden;

 function syncRotation() {
  clearTimeout(timer);
  const stopped = rotationStopped();
  rotation.disabled = reducedMotion.matches;
  rotation.textContent = reducedMotion.matches ? 'Auto-play off' : stopped ? 'Play slides' : 'Pause slides';
  rotation.setAttribute('aria-label', reducedMotion.matches ? 'Automatic slides are off for reduced motion' : stopped ? 'Play service slideshow' : 'Pause service slideshow');
  if (canRotate()) timer = setTimeout(() => showSlide((current + 1) % slides.length), 5000);
 }

 function showSlide(index, manual = false) {
  clearTimeout(timer);
  const photo = slides[index].querySelector('.service-slide-photo');
  photo.loading = 'eager';
  // Manual choices respond immediately; automatic playback waits for the photo.
  if (!manual && (!canRotate() || !photo.complete)) { syncRotation(); return; }
  slides.forEach((slide, i) => {
   slide.classList.toggle('is-leaving', i === current && i !== index);
   slide.classList.toggle('is-active', i === index);
   slide.setAttribute('aria-hidden', String(i !== index));
   slide.inert = i !== index;
   selectors[i].setAttribute('aria-pressed', String(i === index));
  });
  current = index;
  counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  if (manual) announcement.textContent = slides[index].getAttribute('aria-label');
  slides[(current + 1) % slides.length].querySelector('.service-slide-photo').loading = 'eager';
  syncRotation();
 }

 selectors.forEach((button, index) => button.addEventListener('click', () => showSlide(index, true)));
 carousel.querySelector('.photo-controls').addEventListener('keydown', event => {
  const index = selectors.indexOf(event.target);
  if (index < 0) return;
  let next;
  if (event.key === 'ArrowRight') next = (index + 1) % slides.length;
  else if (event.key === 'ArrowLeft') next = (index - 1 + slides.length) % slides.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = slides.length - 1;
  else return;
  event.preventDefault();
  selectors[next].focus();
  showSlide(next, true);
 });
 rotation.hidden = false;
 rotation.addEventListener('click', () => {
  if (rotationStopped()) {
   userPaused = false;
   focusPaused = false;
   if (document.body.classList.contains('motion-paused') && !reducedMotion.matches) setMotion(false);
  } else userPaused = true;
  syncRotation();
 });
 carousel.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible')) { focusPaused = true; syncRotation(); }
 });
 carousel.addEventListener('focusout', event => {
  if (!carousel.contains(event.relatedTarget)) { focusPaused = false; syncRotation(); }
 });
 document.addEventListener('visibilitychange', syncRotation);
 document.addEventListener('leeq:pagechange', syncRotation);
 document.addEventListener('leeq:motionchange', syncRotation);
 if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
   inView = entries[0].isIntersecting;
   syncRotation();
  }, {threshold: 0.2});
  observer.observe(carousel);
 }
 slides[1].querySelector('.service-slide-photo').loading = 'eager';
 syncRotation();
}

// Product enquiries select a valid form option and preserve any existing message.
document.querySelectorAll('[data-product]').forEach(link=>link.addEventListener('click',()=>{
 const product=link.dataset.product;
 const service=form.querySelector('select[name="service"]');
 service.value='Not sure yet';
 const message=form.querySelector('textarea[name="message"]');
 if(!message.value.trim())message.value=`I would like to learn more about ${product}.`;
}));
