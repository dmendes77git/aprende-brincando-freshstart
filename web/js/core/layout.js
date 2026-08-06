/**
 * layout.js - Core Component Layout Engine
 * Fetches and injects modular HTML components from /components directory.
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

  async function fetchPartial(componentName, fallback) {
    const url = `components/${componentName}`;
    const cacheKey = `app_component_${componentName}`;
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
      console.warn(`[LayoutEngine] Could not fetch ${url}, using fallback.`);
    }
    return fallback;
  }

  async function initLayout() {
    const headerContainer = document.getElementById('site-header');
    const footerContainer = document.getElementById('site-footer');

    const [headerHTML, navHTML, profileHTML, footerHTML] = await Promise.all([
      fetchPartial('header.html', DEFAULT_HEADER),
      fetchPartial('navigation.html', DEFAULT_NAV),
      fetchPartial('profile.html', DEFAULT_PROFILE),
      fetchPartial('footer.html', DEFAULT_FOOTER)
    ]);

    if (headerContainer) {
      headerContainer.innerHTML = headerHTML;
      const navSlot = headerContainer.querySelector('#site-nav-slot');
      const profileSlot = headerContainer.querySelector('#site-profile-slot');
      
      if (navSlot) navSlot.innerHTML = navHTML;
      if (profileSlot) profileSlot.innerHTML = profileHTML;
    }

    if (footerContainer) {
      footerContainer.innerHTML = footerHTML;
    }

    document.dispatchEvent(new CustomEvent('layoutLoaded'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }
})();
