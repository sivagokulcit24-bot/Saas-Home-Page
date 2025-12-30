// Set current year in footer
document.addEventListener('DOMContentLoaded', function(){
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if(el) el.textContent = y;

  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close menu when a link is clicked (mobile)
    links.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click', ()=>{
        if(links.classList.contains('open')){
          links.classList.remove('open');
          toggle.setAttribute('aria-expanded','false');
        }
      })
    })
  }

  // Reveal animations: use IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if(revealEls.length){
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      })
    },{threshold:0.12});
    revealEls.forEach(el=>io.observe(el));
  }
});
