/**
 * notifications.js - Achievement Toast & Unlock Notification Manager
 * Accessibility & Performance Optimized: ARIA live regions for screen readers.
 */
class NotificationManager {
  constructor() {
    this.toastTimeout = null;
  }

  showAchievementToast(badge) {
    if (!badge) return;
    
    let toast = document.getElementById('achievementToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'achievementToast';
      toast.className = 'achievement-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.setAttribute('aria-atomic', 'true');
      toast.innerHTML = `
        <div class="toast-icon" aria-hidden="true">🏆</div>
        <div class="toast-content">
          <span class="toast-title">Medalha Desbloqueada!</span>
          <span class="toast-name"></span>
        </div>
      `;
      document.body.appendChild(toast);
    }

    const iconEl = toast.querySelector('.toast-icon');
    const nameEl = toast.querySelector('.toast-name');
    if (iconEl) iconEl.textContent = badge.icon || '🏆';
    if (nameEl) nameEl.textContent = badge.name || 'Nova Conquista';

    toast.classList.add('show');

    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
}

window.notifications = new NotificationManager();
