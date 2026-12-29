/* ============================================================
   SIP Arts Foundation — Shared Nav + Footer Loader
   This is the ONE place to edit the navigation menu and footer.
   Every page loads this file, so a change here updates all pages.
   ============================================================ */

/* ---------- 1. THE NAVIGATION MENU ----------
   To add/remove/rename a menu item, edit the HTML below.
   Links point to page files (about.html, programs.html, etc.).
*/
const SIP_NAV = `
<nav>
  <a href="/index.html" class="nav-logo" aria-label="SIP Arts Foundation home">
    <img src="/sipartsfoundation-logo.png" alt="SIP Arts Foundation" />
  </a>
  <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation" aria-expanded="false">&#9776;</button>
  <ul class="nav-links" id="navLinks">
    <li class="has-dropdown">
      <a href="/about.html" class="dropdown-toggle" data-match="about.html,impact.html,board.html,advocacy-record.html">About <span class="caret">&#9662;</span></a>
      <ul class="dropdown-menu">
        <li><a href="/impact.html">Our Impact</a></li>
        <li><a href="/advocacy-record.html">Public Policy &amp; Advocacy</a></li>
        <li><a href="/about.html#who-we-serve">Who We Serve</a></li>
        <li><a href="/about.html#board">Board</a></li>
        <li><a href="/index.html#gallery">Gallery</a></li>
        <li><a href="/contact.html">Contact</a></li>
      </ul>
    </li>
    <li class="has-dropdown">
      <a href="/programs.html" class="dropdown-toggle" data-match="programs.html,selfadvocacy">Programs <span class="caret">&#9662;</span></a>
      <ul class="dropdown-menu">
        <li><a href="/programs.html">Our Programs</a></li>
        <li><a href="/selfadvocacy">Self-Advocacy</a></li>
      </ul>
    </li>
    <li><a href="/events" data-match="/events">Events</a></li>
    <li class="has-dropdown">
      <a href="/get-involved.html" class="dropdown-toggle" data-match="get-involved.html,membership.html">Get Involved <span class="caret">&#9662;</span></a>
      <ul class="dropdown-menu">
        <li><a href="/opportunities">Volunteer</a></li>
        <li><a href="/get-involved.html#funders">Partner With Us</a></li>
        <li><a href="/get-involved.html#partners">Our Partners</a></li>
        <li><a href="/membership.html">Join SIP Circle</a></li>
      </ul>
    </li>
    <li><a href="https://southernilpathways.com" target="_blank" rel="noopener" aria-label="Southern Illinois Pathways (opens the Pathways website in a new tab)">Pathways</a></li>
    <li><a href="https://shop.sipaf.org">Shop</a></li>
    <li class="nav-actions">
      <a href="https://buy.stripe.com/14AeVfdt10bc6mH0jt9oc07" target="_blank" rel="noopener" class="nav-cta">Donate &#128156;</a>
    </li>
  </ul>
</nav>
`;

/* ---------- 2. THE FOOTER ----------
   Edit address, EIN, links, or legal text here once.
*/
const SIP_FOOTER = `
<footer>
  <div class="footer-nav">
    <a href="/index.html">Home</a>
    <a href="/about.html">About</a>
    <a href="/programs.html">Programs</a>
    <a href="/impact.html">Impact</a>
    <a href="/advocacy-record.html">Policy &amp; Advocacy</a>
    <a href="/membership.html">Membership</a>
    <a href="/get-involved.html">Get Involved</a>
    <a href="/events">Events</a>
    <a href="/contact.html">Contact</a>
  </div>
  <p style="margin-bottom:1.4rem;"><a href="https://southernilpathways.com" target="_blank" rel="noopener" aria-label="Southern Illinois Pathways (opens the Pathways website in a new tab)" style="color:var(--gold);font-weight:600;">Southern Illinois Pathways</a> &nbsp;&middot;&nbsp; a project of SIP Arts Foundation</p>
  <p><strong>SIP Arts Foundation, Inc.</strong> &nbsp;&middot;&nbsp; Illinois Nonprofit Corporation &nbsp;&middot;&nbsp; <a href="https://sipartsfoundation.org">sipartsfoundation.org</a></p>
  <p style="margin-top:.5rem;">3733 S. State Route 159, Suite 218, Glen Carbon, IL 62034 &nbsp;&middot;&nbsp; <a href="mailto:info@sipartsfoundation.org">info@sipartsfoundation.org</a></p>
  <p style="margin-top:1rem; max-width:760px; margin-left:auto; margin-right:auto;">SIP Arts Foundation, Inc. is a 501(c)(3) tax-exempt public charity. Contributions are tax-deductible to the fullest extent allowed by law.</p>
  <div style="margin-top:1.4rem; display:flex; align-items:center; justify-content:center; gap:24px; flex-wrap:wrap;">
    <a href="https://www.thearcofil.org" target="_blank" rel="noopener" aria-label="An approved affiliate of The Arc of Illinois">
      <img src="/arc-affiliate-logo.png" alt="An approved affiliate of The Arc of Illinois" style="width:280px; max-width:80%; height:auto;" onerror="this.parentElement.style.display='none'">
    </a>
    <a href="https://myforefront.org" target="_blank" rel="noopener" aria-label="Proud Member of Forefront">
      <img src="/forefront-member.png" alt="Proud Member of Forefront, the Association for Illinois' Social Impact Sector" style="width:200px; max-width:80%; height:auto; background:#fff; border-radius:10px; padding:4px 8px;" onerror="this.parentElement.style.display='none'">
    </a>
    <a href="https://app.candid.org/profile/16646910/sip-arts-foundation-inc-41-5162632/?pkId=03d0ce35-49b6-473a-9aec-7f4266b083cf" target="_blank" rel="noopener" aria-label="SIP Arts Foundation, Inc. Candid Seal of Transparency">
      <img src="/candid-seal.png?v=1" alt="Candid Seal of Transparency" style="width:100px; height:auto;">
    </a>
  </div>
  <p style="margin-top:10px;font-size:.78rem;opacity:.75">Hosted by <a href="https://www.interserver.net" target="_blank" rel="noopener" style="color:inherit">InterServer</a></p><div class="footer-legal">
    EIN: 41-5162632 &nbsp;&middot;&nbsp; 501(c)(3) Public Charity &nbsp;&middot;&nbsp; &copy; <span id="footerYear">2026</span> SIP Arts Foundation, Inc. All rights reserved.
  </div>
</footer>
`;

/* ---------- 3. INJECT + WIRE UP (no need to edit below) ---------- */
document.addEventListener('DOMContentLoaded', function () {
  // Inject nav
  const navMount = document.getElementById('site-nav');
  if (navMount) navMount.innerHTML = SIP_NAV;

  // Inject footer
  const footMount = document.getElementById('site-footer');
  if (footMount) footMount.innerHTML = SIP_FOOTER;

  // Footer year
  const yr = document.getElementById('footerYear');
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Highlight the current page in the nav
  const path = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a[data-match]').forEach(function (a) {
    const matches = a.getAttribute('data-match').split(',');
    if (matches.some(function (m) {
      m = m.trim();
      if (m === '/events') return location.pathname.indexOf('/events') !== -1;
      return m === path;
    })) {
      a.classList.add('active-page');
    }
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // Count-up animation for any .count elements
  const countEls = document.querySelectorAll('.count');
  const animateCount = function (el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    const step = function (now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = value.toLocaleString() + (progress === 1 ? suffix : '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && countEls.length) {
    const countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); countIO.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    countEls.forEach(function (el) { countIO.observe(el); });
  } else {
    countEls.forEach(function (el) { el.textContent = el.dataset.target + (el.dataset.suffix || ''); });
  }
});
