/**
 * toast.js - UI Toast Notification Component
 * Global toast notification manager (window.toast).
 */
class ToastManager {
  constructor() {
    this.toastTimeout = null;
  }

  show(title, message, icon = '🔔', duration = 4000) {
    let toast = document.getElementById('globalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'globalToast';
      toast.className = 'achievement-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.setAttribute('aria-atomic', 'true');
      toast.innerHTML = `
        <div class="toast-icon" aria-hidden="true">${icon}</div>
        <div class="toast-content">
          <span class="toast-title">${title}</span>
          <span class="toast-name">${message}</span>
        </div>
      `;
      document.body.appendChild(toast);
    } else {
      const iconEl = toast.querySelector('.toast-icon');
      const titleEl = toast.querySelector('.toast-title');
      const nameEl = toast.querySelector('.toast-name');
      if (iconEl) iconEl.textContent = icon;
      if (titleEl) titleEl.textContent = title;
      if (nameEl) nameEl.textContent = message;
    }

    toast.classList.add('show');

    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }
}

window.toast = new ToastManager();
