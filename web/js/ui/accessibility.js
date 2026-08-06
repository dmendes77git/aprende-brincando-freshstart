/**
 * accessibility.js - UI Accessibility & Focus Trap Controller
 * Global keyboard shortcuts, Escape key dialog closing, and focus ring management.
 */
class AccessibilityController {
  constructor() {
    this.initKeyboardListeners();
  }

  initKeyboardListeners() {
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
}

window.accessibility = new AccessibilityController();
