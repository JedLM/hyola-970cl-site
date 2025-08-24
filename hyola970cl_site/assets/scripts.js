
function setActiveNav(){
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('a[data-nav]').forEach(a=>{
    if(a.getAttribute('href').endsWith(here)){ a.style.background='rgba(255,255,255,.12)'; }
  });
}
document.addEventListener('DOMContentLoaded', setActiveNav);
