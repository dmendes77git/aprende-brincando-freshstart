/**
 * storage.js - LocalStorage Helper Engine
 * Resolves child profile key scopes for isolated score tracking.
 */
(function() {
  window.getUserStorageKey = function(key) {
    const activeId = localStorage.getItem('app_active_child_id') || 'child_default';
    return `${activeId}_${key}`;
  };
})();
