const menu = document.querySelector('.mobnav');
menu.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a')) menu.open = false;
});
const navLinks = [...document.querySelectorAll('.desktopnav a')];
const sections = navLinks.map(a => a.hash === '#top' ? document.querySelector('.intro') : document.querySelector(a.hash));
let ticking = false;
function markSection() {
  const bar = document.querySelector('.sitebar').offsetHeight;
  const anchorOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const line = Math.max(bar, anchorOffset) + 2;
  let id = '#top';
  sections.forEach((section,i) => {
    if (section.getBoundingClientRect().top <= line) id = navLinks[i].hash;
  });
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) id = navLinks[navLinks.length-1].hash;
  document.querySelectorAll('.sitebar nav a').forEach(a => {
    if (a.hash === id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  ticking = false;
}
function updateNav() {
  if (!ticking) { ticking = true; requestAnimationFrame(markSection); }
}
markSection();
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);
