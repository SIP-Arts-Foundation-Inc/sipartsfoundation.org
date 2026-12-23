(function(){
  'use strict';
  var install = document.getElementById('psa-install');
  var help = document.getElementById('psa-install-help');
  var deferred = null;
  function standalone(){
    return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }
  function refresh(){
    if (standalone()) { install.hidden = true; help.hidden = true; }
    else { install.hidden = !deferred; help.hidden = false; }
  }
  window.addEventListener('beforeinstallprompt', function(event){
    event.preventDefault(); deferred = event; refresh();
  });
  window.addEventListener('appinstalled', function(){
    deferred = null; install.hidden = true; help.hidden = true;
  });
  install.addEventListener('click', async function(){
    if (!deferred) return;
    var promptEvent = deferred; deferred = null; refresh();
    try {
      await promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      if (choice.outcome === 'accepted') help.hidden = true;
    } catch (_) { refresh(); }
  });
  document.querySelectorAll('[data-psa-jump]').forEach(function(button){
    button.addEventListener('click', function(){
      var target=document.getElementById(button.getAttribute('data-psa-jump'));
      if (!target) return;
      var focus=target.querySelector('h3, h2, input, button') || target;
      if (!focus.matches('input,button,a,[tabindex]')) focus.setAttribute('tabindex','-1');
      target.scrollIntoView({block:'start', behavior:'auto'});
      focus.focus({preventScroll:true});
    });
  });
  refresh();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/selfadvocacy/app-sw.js',
    {scope:'/selfadvocacy/'}).catch(function(){ /* Existing online hub remains available. */ });
})();
