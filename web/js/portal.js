/**
 * Aprende Brincando Portal Controller - Dynamic Module Status Calculator
 * Dynamically computes card statuses (🟢 Completa, 🟡 Em Curso, 🔴 Por Iniciar) strictly for the active child profile!
 */
document.addEventListener('DOMContentLoaded', () => {
  const updateModuleStatuses = () => {
    const active = window.profiles ? window.profiles.getActiveProfile() : null;
    const activeScores = active && active.scores ? active.scores : {};
    const getKey = (k) => (window.getUserStorageKey ? window.getUserStorageKey(k) : k);

    const getScore = (modKey, lsKey) => {
      const fromProfile = activeScores[modKey] || 0;
      const fromLS = parseInt(localStorage.getItem(getKey(lsKey)) || '0', 10);
      return Math.max(fromProfile, fromLS);
    };

    // 1. Horas Status
    const horasScore = getScore('horas', 'time_teacher_score');
    const horasBadges = JSON.parse(localStorage.getItem(getKey('time_teacher_unlocked_badges')) || '[]');
    const statusHoras = document.getElementById('statusHoras');

    if (statusHoras) {
      if (horasBadges.length >= 4 || horasScore >= 50) {
        statusHoras.className = 'status-badge status-completa';
        statusHoras.textContent = '🟢 Completa';
      } else if (horasScore > 0 || horasBadges.length > 0) {
        statusHoras.className = 'status-badge status-em-curso';
        statusHoras.textContent = '🟡 Em Curso';
      } else {
        statusHoras.className = 'status-badge status-por-iniciar';
        statusHoras.textContent = '🔴 Por Iniciar';
      }
    }

    // 2. Dias Status
    const diasScore = getScore('dias', 'dias_score');
    const statusDias = document.getElementById('statusDias');
    if (statusDias) {
      if (diasScore >= 30) {
        statusDias.className = 'status-badge status-completa';
        statusDias.textContent = '🟢 Completa';
      } else if (diasScore > 0) {
        statusDias.className = 'status-badge status-em-curso';
        statusDias.textContent = '🟡 Em Curso';
      } else {
        statusDias.className = 'status-badge status-por-iniciar';
        statusDias.textContent = '🔴 Por Iniciar';
      }
    }

    // 3. Meses Status
    const mesesScore = getScore('meses', 'meses_score');
    const statusMeses = document.getElementById('statusMeses');
    if (statusMeses) {
      if (mesesScore >= 30) {
        statusMeses.className = 'status-badge status-completa';
        statusMeses.textContent = '🟢 Completa';
      } else if (mesesScore > 0) {
        statusMeses.className = 'status-badge status-em-curso';
        statusMeses.textContent = '🟡 Em Curso';
      } else {
        statusMeses.className = 'status-badge status-por-iniciar';
        statusMeses.textContent = '🔴 Por Iniciar';
      }
    }

    // 4. Estações Status
    const estacoesScore = getScore('estacoes', 'estacoes_score');
    const statusEstacoes = document.getElementById('statusEstacoes');
    if (statusEstacoes) {
      if (estacoesScore >= 30) {
        statusEstacoes.className = 'status-badge status-completa';
        statusEstacoes.textContent = '🟢 Completa';
      } else if (estacoesScore > 0) {
        statusEstacoes.className = 'status-badge status-em-curso';
        statusEstacoes.textContent = '🟡 Em Curso';
      } else {
        statusEstacoes.className = 'status-badge status-por-iniciar';
        statusEstacoes.textContent = '🔴 Por Iniciar';
      }
    }

    // 5. Exame Status
    const exameScore = getScore('exame', 'exame_score');
    const examsCompleted = parseInt(localStorage.getItem(getKey('app_exams_completed')) || '0', 10);
    const statusExame = document.getElementById('statusExame');
    if (statusExame) {
      if (examsCompleted >= 1 || exameScore >= 100) {
        statusExame.className = 'status-badge status-completa';
        statusExame.textContent = '🟢 Completa';
      } else if (exameScore > 0) {
        statusExame.className = 'status-badge status-em-curso';
        statusExame.textContent = '🟡 Em Curso';
      } else {
        statusExame.className = 'status-badge status-por-iniciar';
        statusExame.textContent = '🔴 Desafio Final';
      }
    }
  };

  updateModuleStatuses();
});
