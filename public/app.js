const button=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');button?.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');button?.setAttribute('aria-expanded','false');}));document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
// Dissuasion simple de la copie (ne protège pas le contenu contre les outils développeur).
document.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('selectstart', event => {
  if (!event.target.closest('input, textarea')) event.preventDefault();
});
document.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && ['c','u','s','a'].includes(key)) event.preventDefault();
});
