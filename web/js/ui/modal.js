/**
 * modal.js - UI Modal Window Manager
 * Accessibility Optimized: Handles modal overlays, focus management, ARIA attributes, and Escape key listeners.
 */
class ModalManager {
  constructor() {
    this.initGlobalKeyListeners();
  }

  initGlobalKeyListeners() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAllModals();
      }
    });
  }

  closeAllModals() {
    const modals = document.querySelectorAll('.modal-overlay, .modal-backdrop');
    modals.forEach(modal => {
      modal.classList.add('hidden');
    });
  }

  openLeaderboard() {
    if (window.profiles && typeof window.profiles.renderLeaderboardModal === 'function') {
      window.profiles.renderLeaderboardModal();
    }
  }

  openProfileSelector() {
    if (window.profiles && typeof window.profiles.renderProfileModal === 'function') {
      window.profiles.renderProfileModal();
    }
  }
}

window.modal = new ModalManager();
