document.addEventListener('DOMContentLoaded',()=>{
  const loader=document.querySelector('.preloader');
  window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),250));
  setTimeout(()=>loader?.classList.add('done'),2200);
  const progress=document.querySelector('.scroll-progress');
  const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'};
  addEventListener('scroll',update,{passive:true});update();
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.14});
  document.querySelectorAll('.reveal,.skill-bars').forEach(el=>revealObserver.observe(el));
  const header=document.querySelector('.site-header'),toggle=document.querySelector('.menu-toggle');
  toggle?.addEventListener('click',()=>header.classList.toggle('menu-open'));
  document.querySelectorAll('.desktop-nav a').forEach(a=>a.addEventListener('click',()=>header.classList.remove('menu-open')));
});