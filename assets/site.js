
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('nav'), drop=document.querySelector('.dropdown'), dt=document.querySelector('.drop-toggle');
function closeMenus(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');drop.classList.remove('open');dt.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
dt.addEventListener('click',()=>{let open=drop.classList.toggle('open');dt.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',ev=>{if(!drop.contains(ev.target)){drop.classList.remove('open');dt.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeMenus()});
