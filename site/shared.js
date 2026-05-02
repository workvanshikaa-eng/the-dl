// Shared nav, footer, tweaks wiring for The Distribution Lab

const NAV_LINKS = [
  { href: 'index.html', label: 'Home' },
  { href: 'about.html', label: 'About' },
  { href: 'services.html', label: 'Services' },
  { href: 'work.html', label: 'Work' },
  { href: 'distrute.html', label: 'Distrute' },
  { href: 'blog.html', label: 'Journal' },
  { href: 'tools.html', label: 'Free Tools' },
  { href: 'contact.html', label: 'Contact' },
];

function renderNav(activeHref) {
  const links = NAV_LINKS.map(l => {
    const cls = l.href === activeHref ? 'active' : '';
    return `<a href="${l.href}" class="${cls}">${l.label}</a>`;
  }).join('');
  return `
    <nav class="nav">
      <div class="container">
        <div class="nav-row">
          <a href="index.html" class="nav-brand">
            <span class="mark">d</span>
            <span>The Distribution Lab</span>
          </a>
          <div class="nav-links">${links}</div>
          <a href="contact.html" class="btn btn-sm">Book a call <span class="arrow">→</span></a>
        </div>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="nav-brand" style="color: var(--paper)">
              <span class="mark">d</span>
              <span>The Distribution Lab</span>
            </a>
            <div class="footer-tag">Distribution for SaaS founders. Built by Vanshika Garg, Kanpur.</div>
          </div>
          <div>
            <h4>Site</h4>
            <div class="footer-links">
              <a href="index.html">Home</a>
              <a href="about.html">About</a>
              <a href="services.html">Services</a>
              <a href="work.html">Work</a>
              <a href="distrute.html">Distrute</a>
              <a href="blog.html">Journal</a>
              <a href="contact.html">Contact</a>
            </div>
          </div>
          <div>
            <h4>Free tools</h4>
            <div class="footer-links">
              <a href="tools.html#auditor">LinkedIn Auditor</a>
              <a href="tools.html#selector">Channel Selector</a>
              <a href="tools.html#ideas">Content Idea Generator</a>
              <a href="linkedin-audit.html">LinkedIn Audit</a>
            </div>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <div class="footer-links">
              <a href="#">LinkedIn ↗</a>
              <a href="#">Twitter / X ↗</a>
              <a href="#">Instagram ↗</a>
              <a href="mailto:hello@thedistributionlab.com">hello@thedistributionlab.com</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2025 The Distribution Lab</span>
          <span>Founded Dec 2025 · Kanpur</span>
          <span><a href="#">Privacy</a> · <a href="#">Terms</a></span>
        </div>
      </div>
    </footer>
  `;
}

function mountChrome(activeHref) {
  const navHost = document.getElementById('nav-host');
  const footerHost = document.getElementById('footer-host');
  if (navHost) navHost.innerHTML = renderNav(activeHref);
  if (footerHost) footerHost.innerHTML = renderFooter();
  // Ambient grain
  if (!document.querySelector('.ambient-grain')) {
    const g = document.createElement('div');
    g.className = 'ambient-grain';
    document.body.appendChild(g);
  }
}

// THEME PERSISTENCE
const THEME_KEY = 'tdl-theme';
function applyTheme(name) {
  if (!name || name === 'safe') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', name);
  }
  try { localStorage.setItem(THEME_KEY, name || 'safe'); } catch(e){}
}
function loadTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t) applyTheme(t);
  } catch(e){}
}
loadTheme();

window.TDL = { mountChrome, applyTheme, NAV_LINKS };
