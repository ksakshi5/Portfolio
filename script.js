
// Smooth scrolling for nav links
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Theme toggle (simple light/dark switch)
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', function(){
    document.documentElement.classList.toggle('light');
    themeBtn.textContent = document.documentElement.classList.contains('light') ? '🌞' : '🌙';
  });

  // Contact form mock submit
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const resp = document.getElementById('formResponse');
    resp.textContent = 'Thanks — your message has been prepared. (This demo does not send emails.)';
    form.reset();
  });
});
