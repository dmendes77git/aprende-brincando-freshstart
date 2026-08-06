/**
 * modal.js - UI Modal Window Manager
 * Manages Leaderboard modal, Profile selector modal, and onboarding overlays.
 */
class ModalManager {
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
