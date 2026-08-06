/**
 * navbar.js - UI Navigation Bar Component & Layout Loader
 * Performance Optimized: Uses sessionStorage caching for instant 0ms component loads.
 * Accessibility Optimized: ARIA landmarks, aria-current="page", and keyboard navigation.
 */
(function() {
  const DEFAULT_HEADER = `<header class="portal-top-bar glass-card" role="banner">
  <a href="index.html" class="nav-brand" aria-label="Aprende Brincando - Página Inicial">
    <span class="nav-icon" aria-hidden="true">🎨</span>
    <span class="nav-title">Aprende Brincando!</span>
  </a>
  <div id="site-nav-slot"></div>
  <div id="site-profile-slot"></div>
</header>`;

  const DEFAULT_NAV = `<nav class="nav-links" aria-label="Navegação Principal">
  <a href="index.html" class="nav-link">
    <span class="link-icon" aria-hidden="true">🏠</span>
    <span class="link-text">Início</span>
  </a>
  <a href="horas.html" class="nav-link">
    <span class="link-icon" aria-hidden="true">⏰</span>
    <span class="link-text">Aprende as Horas</span>
  </a>
  <a href="dias.html" class="nav-link">
    <span class="link-icon" aria-hidden="true">📅</span>
    <span class="link-text">Dias da Semana</span>
  </a>
  <a href="meses.html" class="nav-link">
    <span class="link-icon" aria-hidden="true">🗓️</span>
    <span class="link-text">Os Meses</span>
  </a>
  <a href="estacoes.html" class="nav-link">
    <span class="link-icon" aria-hidden="true">🍂</span>
    <span class="link-text">Estações do Ano</span>
  </a>
  <a href="exame.html" class="nav-link">
    <span class="link-icon" aria-hidden="true">📝</span>
    <span class="link-text">Modo Exame</span>
  </a>
  <a href="#" id="openLeaderboardBtn" class="nav-link" role="button" aria-haspopup="dialog">
    <span class="link-icon" aria-hidden="true">🥇</span>
    <span class="link-text">Quadro de Honra</span>
  </a>
</nav>`;

  const DEFAULT_PROFILE = `<div id="topbarUserWrapper" class="topbar-user-wrapper">
  <button id="topbarUserBtn" class="topbar-user-btn" aria-label="Perfil Atual - Clique para Mudar de Criança" aria-haspopup="dialog">
    <span class="user-av" aria-hidden="true">🦁</span>
    <span class="user-name">Aprendiz</span>
    <span class="dropdown-arrow" aria-hidden="true">⚙️</span>
  </button>
</div>`;

  const DEFAULT_FOOTER = `<footer class="app-footer" role="contentinfo">
  <p>Aprende Brincando! • Jogos Educativos para Crianças 🎓🎨</p>
</footer>`;

  // Performance Optimization: Cache HTML partials in sessionStorage for instant 0ms transition
  async function fetchPartial(url, fallback) {
    const cacheKey = `app_component_${url}`;
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) return cached;

    try {
      const res = await fetch(url);
      if (res.ok) {
        const text = await res.text();
        sessionStorage.setItem(cacheKey, text);
        return text;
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
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  // Performance Optimization: Event Delegation on navigation links container
  function setupNavEventDelegation(headerContainer) {
    if (!headerContainer) return;

    headerContainer.addEventListener('click', (e) => {
      const leadBtn = e.target.closest('#openLeaderboardBtn');
      if (leadBtn) {
        e.preventDefault();
        if (window.modal && typeof window.modal.openLeaderboard === 'function') {
          window.modal.openLeaderboard();
        } else if (window.profiles && typeof window.profiles.renderLeaderboardModal === 'function') {
          window.profiles.renderLeaderboardModal();
        }
      }
    });
  }

  async function initNavbarLayout() {
    const headerContainer = document.getElementById('site-header');
    const footerContainer = document.getElementById('site-footer');

    // Load partials in parallel (cached from sessionStorage if available)
    const [headerHTML, navHTML, profileHTML, footerHTML] = await Promise.all([
      fetchPartial('header.html', DEFAULT_HEADER),
      fetchPartial('navigation.html', DEFAULT_NAV),
      fetchPartial('profile.html', DEFAULT_PROFILE),
      fetchPartial('footer.html', DEFAULT_FOOTER)
    ]);

    // Batch DOM insertion
    if (headerContainer) {
      headerContainer.innerHTML = headerHTML;
      const navSlot = headerContainer.querySelector('#site-nav-slot');
      const profileSlot = headerContainer.querySelector('#site-profile-slot');
      
      if (navSlot) navSlot.innerHTML = navHTML;
      if (profileSlot) profileSlot.innerHTML = profileHTML;

      setupNavEventDelegation(headerContainer);
    }

    if (footerContainer) {
      footerContainer.innerHTML = footerHTML;
    }

    setActiveNavLink();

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
