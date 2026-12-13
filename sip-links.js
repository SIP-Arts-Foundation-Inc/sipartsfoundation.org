/* SIP Arts Foundation: "All our links" line (links.sipaf.org) added to every page footer. Edit here only. */
(function(){
  var URL='https://links.sipaf.org';
  var css='.sip-links-line{margin:1rem auto .5rem;padding:0 4.25rem;text-align:center;font-size:.95rem;line-height:1.5}'+
    '.sip-links-line a{color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px}'+
    '.sip-links-line a:focus-visible{outline:3px solid #075a9c;outline-offset:3px}'+
    '.sip-links-bar{padding:1.25rem 1rem 1.5rem;text-align:center;background:#FAF6EC;color:#14243D}'+
    '.sip-links-bar.on-landing{padding-bottom:10rem}';
  function line(){
    var p=document.createElement('p'); p.className='sip-links-line';
    p.innerHTML='All our links in one place: <a href="'+URL+'">links.sipaf.org</a>';
    return p;
  }
  function init(){
    if(document.querySelector('.sip-links-line')) return;
    var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);
    var fs=document.querySelectorAll('footer'), f=fs.length?fs[fs.length-1]:null;
    if(f && !f.classList.contains('landing-footer')){ f.appendChild(line()); return; }
    var bar=document.createElement('div'); bar.className='sip-links-bar'+(f?' on-landing':''); bar.appendChild(line());
    document.body.appendChild(bar);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
