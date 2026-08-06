/**
 * navbar.js - UI Navigation Bar Component & Layout Loader
 * Manages top navigation bar, active tab highlighting, and profile topbar widget injection.
 */
(function() {
  const DEFAULT_HEADER = `<header class="portal-top-bar glass-card">
  <a href="index.html" class="nav-brand">
    <span class="nav-icon">🎨</span>
    <span class="nav-title">Aprende Brincando!</span>
  </a>
  <div id="site-nav-slot"></div>
  <div id="site-profile-slot"></div>
</header>`;

  const DEFAULT_NAV = `<nav class="nav-links">
  <a href="index.html" class="nav-link">
    <span class="link-icon">🏠</span>
    <span class="link-text">Início</span>
  </a>
  <a href="horas.html" class="nav-link">
    <span class="link-icon">⏰</span>
    <span class="link-text">Aprende as Horas</span>
  </a>
  <a href="dias.html" class="nav-link">
    <span class="link-icon">📅</span>
    <span class="link-text">Dias da Semana</span>
  </a>
  <a href="meses.html" class="nav-link">
    <span class="link-icon">🗓️</span>
    <span class="link-text">Os Meses</span>
  </a>
  <a href="estacoes.html" class="nav-link">
    <span class="link-icon">🍂</span>
    <span class="link-text">Estações do Ano</span>
  </a>
  <a href="exame.html" class="nav-link">
    <span class="link-icon">📝</span>
    <span class="link-text">Modo Exame</span>
  </a>
  <a href="#" id="openLeaderboardBtn" class="nav-link">
    <span class="link-icon">🥇</span>
    <span class="link-text">Quadro de Honra</span>
  </a>
</nav>`;

  const DEFAULT_PROFILE = `<div id="topbarUserWrapper" class="topbar-user-wrapper">
  <button id="topbarUserBtn" class="topbar-user-btn" title="Perfil Atual - Clique para Mudar ou Adicionar Criança">
    <span class="user-av">🦁</span>
    <span class="user-name">Aprendiz</span>
    <span class="dropdown-arrow">⚙️</span>
  </button>
</div>`;

  const DEFAULT_FOOTER = `<footer class="app-footer">
  <p>Aprende Brincando! • Jogos Educativos para Crianças 🎓🎨</p>
</footer>`;

  async function fetchPartial(url, fallback) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        return await res.text();
      }
    } catch (e) {
      console.warn(`[Navbar] Could not fetch ${url}, using fallback.`);
    }
    return fallback;
  }

  function setActiveNavLink() {
    let currentPath = window.location.pathname.split('/').pop() || 'index.html';
    if (!currentPath || currentPath === '') currentPath = 'index.html';

    const navLinks = document.querySelectorAll('.nav-links .nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  function bindLeaderboardButton() {
    const leadNavBtn = document.getElementById('openLeaderboardBtn');
    if (leadNavBtn) {
      leadNavBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.modal && typeof window.modal.openLeaderboard === 'function') {
          window.modal.openLeaderboard();
        } else if (window.profiles && typeof window.profiles.renderLeaderboardModal === 'function') {
          window.profiles.renderLeaderboardModal();
        }
      });
    }
  }

  async function initNavbarLayout() {
    const headerContainer = document.getElementById('site-header');
    const footerContainer = document.getElementById('site-footer');

    // Load partials in parallel
    const [headerHTML, navHTML, profileHTML, footerHTML] = await Promise.all([
      fetchPartial('header.html', DEFAULT_HEADER),
      fetchPartial('navigation.html', DEFAULT_NAV),
      fetchPartial('profile.html', DEFAULT_PROFILE),
      fetchPartial('footer.html', DEFAULT_FOOTER)
    ]);

    // Inject Header
    if (headerContainer) {
      headerContainer.innerHTML = headerHTML;
      const navSlot = headerContainer.querySelector('#site-nav-slot');
      const profileSlot = headerContainer.querySelector('#site-profile-slot');
      
      if (navSlot) navSlot.innerHTML = navHTML;
      if (profileSlot) profileSlot.innerHTML = profileHTML;
    }

    // Inject Footer
    if (footerContainer) {
      footerContainer.innerHTML = footerHTML;
    }

    // Highlight active page link
    setActiveNavLink();

    // Bind Leaderboard Modal Event
    bindLeaderboardButton();

    // If window.profiles is initialized, update topbar UI
    if (window.profiles && typeof window.profiles.updateTopbarUI === 'function') {
      window.profiles.updateTopbarUI();
    }

    document.dispatchEvent(new CustomEvent('layoutLoaded'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavbarLayout);
  } else {
    initNavbarLayout();
  }
})();
