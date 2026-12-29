const button=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
button?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(open));
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  button?.setAttribute('aria-expanded','false');
}));
document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
// Le texte reste sélectionnable et copiable pour une navigation accessible.
