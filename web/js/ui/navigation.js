/**
 * navigation.js - UI Navigation & Active Tab Controller
 * Highlights active page links and handles navigation events.
 */
class NavigationController {
  constructor() {
    document.addEventListener('layoutLoaded', () => this.init());
    if (document.readyState !== 'loading') {
      this.init();
    } else {
      document.addEventListener('DOMContentLoaded', () => this.init());
    }
  }

  init() {
    this.setActiveNavLink();
    this.setupDelegation();
  }

  setActiveNavLink() {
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

  setupDelegation() {
    const headerContainer = document.getElementById('site-header');
    if (!headerContainer || headerContainer.dataset.navBound) return;
    headerContainer.dataset.navBound = 'true';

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
}

window.navigation = new NavigationController();
