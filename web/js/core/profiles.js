window.getUserStorageKey = function(key) {
  const activeId = localStorage.getItem('app_active_child_id') || 'child_default';
  return `${activeId}_${key}`;
};

class ProfilesEngine {
  constructor() {
    this.avatars = ['🦁', '🦊', '🦄', '🚀', '👑', '🎨', '🐬', '🐯'];

    // Auto-reset all old users and scores once to ensure a 100% clean slate
    if (!localStorage.getItem('app_reset_v25')) {
      try {
        localStorage.clear();
      } catch (e) {}
      localStorage.setItem('app_reset_v25', 'true');
    }

    this.profiles = this.loadProfiles();
    this.activeProfileId = localStorage.getItem('app_active_child_id') || null;

    if (this.profiles.length === 0) {
      const defaultProfile = {
        id: 'child_default',
        name: 'Aprendiz',
        avatar: '🦁',
        scores: { horas: 0, dias: 0, meses: 0, estacoes: 0, exame: 0 },
        streaks: { horas: 0, dias: 0, meses: 0, estacoes: 0, exame: 0 },
        unlockedAchievements: {},
        examsCompleted: 0,
        createdAt: new Date().toLocaleDateString('pt-PT')
      };
      this.profiles.push(defaultProfile);
      this.saveProfiles();
      this.activeProfileId = defaultProfile.id;
      localStorage.setItem('app_active_child_id', defaultProfile.id);
    }

    let active = this.getActiveProfile();
    if (!active && this.profiles.length > 0) {
      this.setActiveProfile(this.profiles[0].id);
      active = this.profiles[0];
    }
  }

  clearAllData() {
    try {
      localStorage.clear();
    } catch (e) {}
    localStorage.setItem('app_reset_v25', 'true');

    const defaultProfile = {
      id: 'child_default',
      name: 'Aprendiz',
      avatar: '🦁',
      scores: { horas: 0, dias: 0, meses: 0, estacoes: 0, exame: 0 },
      streaks: { horas: 0, dias: 0, meses: 0, estacoes: 0, exame: 0 },
      unlockedAchievements: {},
      examsCompleted: 0,
      createdAt: new Date().toLocaleDateString('pt-PT')
    };
    this.profiles = [defaultProfile];
    this.activeProfileId = defaultProfile.id;
    this.saveProfiles();
    localStorage.setItem('app_active_child_id', defaultProfile.id);

    const modal = document.getElementById('profileSwitcherModal');
    if (modal) modal.classList.add('hidden');
    const reportModal = document.getElementById('userReportModal');
    if (reportModal) reportModal.classList.add('hidden');

    window.location.reload();
  }

  loadProfiles() {
    try {
      const stored = localStorage.getItem('app_child_profiles');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  saveProfiles() {
    try {
      localStorage.setItem('app_child_profiles', JSON.stringify(this.profiles));
    } catch (e) {}
  }

  getActiveProfile() {
    if (this.activeProfileId) {
      const found = this.profiles.find(p => p.id === this.activeProfileId);
      if (found) return found;
    }
    return (this.profiles && this.profiles.length > 0) ? this.profiles[0] : null;
  }

  setActiveProfile(id) {
    if (!id) return;
    this.activeProfileId = id;
    localStorage.setItem('app_active_child_id', id);

    // Hide any open profile modals
    const modal = document.getElementById('profileSwitcherModal');
    if (modal) modal.classList.add('hidden');

    const reportModal = document.getElementById('userReportModal');
    if (reportModal) reportModal.classList.add('hidden');

    this.updateProfilePill();
    this.updateTopbarUserMenu();

    if (window.achievements) {
      window.achievements.unlockedMap = window.achievements.loadUnlocked();
      window.achievements.updatePillCount();
      if (typeof window.achievements.injectHeaderButton === 'function') {
        window.achievements.injectHeaderButton();
      }
    }

    // Refresh page to reflect new user's progress
    window.location.reload();
  }

  createProfile(name, avatar) {
    // Remove temporary placeholder profile if user creates a real profile
    this.profiles = this.profiles.filter(p => p.id !== 'child_default');

    const newProfile = {
      id: 'child_' + Date.now(),
      name: name.trim() || 'Pequeno Aprendiz',
      avatar: avatar || '🦁',
      scores: {
        horas: 0,
        dias: 0,
        meses: 0,
        estacoes: 0,
        exame: 0
      },
      streaks: {
        horas: 0,
        dias: 0,
        meses: 0,
        estacoes: 0,
        exame: 0
      },
      unlockedAchievements: {},
      examsCompleted: 0,
      createdAt: new Date().toLocaleDateString('pt-PT')
    };

    this.profiles.push(newProfile);
    this.saveProfiles();
    this.activeProfileId = newProfile.id;
    localStorage.setItem('app_active_child_id', newProfile.id);
    return newProfile;
  }

  getTotalPoints(profile) {
    if (!profile) return 0;
    const pId = profile.id;
    const sHoras = parseInt(localStorage.getItem(`${pId}_time_teacher_score`) || (profile.scores ? profile.scores.horas : 0) || '0', 10);
    const sDias = parseInt(localStorage.getItem(`${pId}_dias_score`) || (profile.scores ? profile.scores.dias : 0) || '0', 10);
    const sMeses = parseInt(localStorage.getItem(`${pId}_meses_score`) || (profile.scores ? profile.scores.meses : 0) || '0', 10);
    const sEstacoes = parseInt(localStorage.getItem(`${pId}_estacoes_score`) || (profile.scores ? profile.scores.estacoes : 0) || '0', 10);
    const sExame = parseInt(localStorage.getItem(`${pId}_exame_score`) || (profile.scores ? profile.scores.exame : 0) || '0', 10);
    return sHoras + sDias + sMeses + sEstacoes + sExame;
  }

  getProfileStats(profile) {
    const defaultStats = {
      totalAnswered: 0,
      totalCorrect: 0,
      accuracy: 0,
      modules: {
        horas: { answered: 0, correct: 0 },
        dias: { answered: 0, correct: 0 },
        meses: { answered: 0, correct: 0 },
        estacoes: { answered: 0, correct: 0 },
        exame: { answered: 0, correct: 0 }
      }
    };
    if (!profile) return defaultStats;
    try {
      const pId = profile.id;
      const statsStored = localStorage.getItem(`${pId}_app_question_stats`);
      const statsObj = statsStored ? JSON.parse(statsStored) : defaultStats;
      const totalAns = statsObj.totalAnswered || 0;
      const totalCor = statsObj.totalCorrect || 0;
      const acc = totalAns > 0 ? Math.round((totalCor / totalAns) * 100) : 0;
      return {
        totalAnswered: totalAns,
        totalCorrect: totalCor,
        accuracy: acc,
        modules: statsObj.modules || {}
      };
    } catch (e) {
      return defaultStats;
    }
  }

  updateProfileScore(moduleKey, scoreToAdd, streakVal = 0) {
    const active = this.getActiveProfile();
    if (!active) return;

    if (!active.scores) active.scores = {};
    if (!active.streaks) active.streaks = {};

    active.scores[moduleKey] = Math.max(active.scores[moduleKey] || 0, scoreToAdd);
    active.streaks[moduleKey] = Math.max(active.streaks[moduleKey] || 0, streakVal);
    this.saveProfiles();

    const keyMap = {
      'horas': 'time_teacher_score',
      'dias': 'dias_score',
      'meses': 'meses_score',
      'estacoes': 'estacoes_score',
      'exame': 'exame_score'
    };
    if (keyMap[moduleKey]) {
      localStorage.setItem(window.getUserStorageKey(keyMap[moduleKey]), scoreToAdd);
    }
  }

  checkFirstAccess() {
    this.removeProfilePill();
    this.injectTopbarUserMenu();
  }

  removeProfilePill() {
    const pill = document.getElementById('profilePillBtn');
    if (pill) {
      if (pill.nextSibling && pill.nextSibling.classList && pill.nextSibling.classList.contains('score-divider')) {
        pill.nextSibling.remove();
      }
      pill.remove();
    }
  }

  injectProfilePill() {
    this.removeProfilePill();
    this.injectTopbarUserMenu();
  }

  updateTopbarUserMenu() {
    const active = this.getActiveProfile();
    if (!active) return;

    const av = document.querySelector('#topbarUserBtn .user-av');
    const name = document.querySelector('#topbarUserBtn .user-name');

    if (av && name) {
      av.textContent = active.avatar;
      name.textContent = active.name;
    } else {
      this.injectTopbarUserMenu();
    }
  }

  injectTopbarUserMenu() {
    const active = this.getActiveProfile();
    if (!active) return;

    let wrapper = document.getElementById('topbarUserWrapper');
    const topBar = document.querySelector('.portal-top-bar') || document.querySelector('.app-header');

    if (!wrapper && topBar) {
      wrapper = document.createElement('div');
      wrapper.id = 'topbarUserWrapper';
      wrapper.className = 'topbar-user-wrapper';
      topBar.appendChild(wrapper);
    }

    if (wrapper) {
      wrapper.innerHTML = `
        <button id="topbarUserBtn" class="topbar-user-btn" title="Perfil Atual - Clique para Mudar ou Adicionar Criança">
          <span class="user-av">${active.avatar}</span>
          <span class="user-name">${active.name}</span>
          <span class="dropdown-arrow">⚙️</span>
        </button>
      `;

      const btn = wrapper.querySelector('#topbarUserBtn');
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.renderProfileSwitcherModal();
        });
      }
    }
  }

  renderOnboardingModal() {
    let modal = document.getElementById('onboardingModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'onboardingModal';
      modal.className = 'modal-overlay';
      document.body.appendChild(modal);
    }

    let selectedAvatar = this.avatars[0];

    modal.innerHTML = `
      <div class="modal-card glass-card onboarding-modal-card">
        <div class="onboarding-header">
          <span class="onboarding-icon">🚀</span>
          <h2>Bem-vindo ao Aprende Brincando!</h2>
          <p>Para começares a aprender, ganhares pontos e desbloqueares conquistas, escreve o teu nome:</p>
        </div>

        <div class="onboarding-body">
          <div class="form-group">
            <label class="form-label">Escolhe o teu Avatar:</label>
            <div id="avatarPickerGrid" class="avatar-picker-grid">
              ${this.avatars.map((av, idx) => `
                <button class="avatar-option-btn ${idx === 0 ? 'selected' : ''}" data-avatar="${av}">
                  ${av}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="form-group">
            <label for="childNameInput" class="form-label">Como te chamas?</label>
            <input type="text" id="childNameInput" class="child-name-input" placeholder="Escreve o teu nome aqui (ex: Maria, João)..." maxlength="20" autofocus />
          </div>

          <button id="submitOnboardingBtn" class="btn-onboarding-submit">
            ✨ Começar a Jogar!
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');

    // Avatar selector logic
    const avatarBtns = modal.querySelectorAll('.avatar-option-btn');
    avatarBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        avatarBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedAvatar = btn.getAttribute('data-avatar');
      });
    });

    const nameInput = document.getElementById('childNameInput');
    const submitBtn = document.getElementById('submitOnboardingBtn');

    const handleSubmit = () => {
      const name = nameInput.value.trim();
      if (!name) {
        nameInput.style.borderColor = '#ef4444';
        nameInput.focus();
        return;
      }
      this.createProfile(name, selectedAvatar);
      modal.classList.add('hidden');
      this.injectProfilePill();
      this.injectTopbarUserMenu();
      if (typeof FireworksEngine !== 'undefined') {
        new FireworksEngine('fireworksCanvas').triggerFireworks();
      }
      window.location.reload();
    };

    if (submitBtn) submitBtn.addEventListener('click', handleSubmit);
    if (nameInput) {
      nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSubmit();
      });
    }
  }

  renderProfileSwitcherModal() {
    let modal = document.getElementById('profileSwitcherModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'profileSwitcherModal';
      modal.className = 'modal-overlay hidden';
      document.body.appendChild(modal);
    }

    const active = this.getActiveProfile();

    modal.innerHTML = `
      <div class="modal-card glass-card profile-switcher-card">
        <div class="onboarding-header">
          <span class="onboarding-icon">👤</span>
          <h2>Quem está a jogar?</h2>
          <p>Escolhe o teu perfil ou adiciona uma nova criança para guardar o teu progresso!</p>
        </div>

        <div class="onboarding-body">
          <div class="profiles-grid">
            ${this.profiles.map(p => {
              const isActive = active && active.id === p.id;
              const pts = this.getTotalPoints(p);
              return `
                <div class="profile-card-option ${isActive ? 'active' : ''}" data-id="${p.id}">
                  <span class="profile-card-av">${p.avatar}</span>
                  <span class="profile-card-name">${p.name}</span>
                  <span class="profile-card-pts">🏆 ${pts} pts</span>
                  ${isActive ? '<span class="active-badge">⭐ Em Jogo</span>' : `<button class="btn-select-child switch-profile-btn" data-id="${p.id}">Escolher</button>`}
                  <button class="btn-report-card" data-report-id="${p.id}" title="Ver Histórico de ${p.name}">📜 Histórico</button>
                </div>
              `;
            }).join('')}
          </div>

          <div class="profile-modal-actions">
            <button id="openUserReportModalBtn" class="btn-onboarding-submit style-user-report">
              📜 Histórico & Desempenho
            </button>
            <button id="addNewChildModalBtn" class="btn-onboarding-submit style-add-new">
              ➕ Adicionar Nova Criança
            </button>
            <button id="resetAllProfilesBtn" class="btn-danger-reset width-full" style="margin-top: 10px; background: rgba(239, 68, 68, 0.08); color: #ef4444; border: 1.5px dashed #f87171; padding: 10px; border-radius: 14px; font-weight: 700; font-size: 0.88rem; cursor: pointer; transition: all 0.2s ease;">
              🗑️ Apagar Todos os Perfis & Pontuações
            </button>
            <button id="closeProfileModalBtn" class="btn-secondary width-full">
              Fechar
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');

    const closeModal = () => modal.classList.add('hidden');
    const closeBtn = document.getElementById('closeProfileModalBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    const resetBtn = document.getElementById('resetAllProfilesBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Tens a certeza que desejas apagar TODOS os perfis, pontos e conquistas?')) {
          this.clearAllData();
        }
      });
    }

    modal.querySelectorAll('.switch-profile-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        if (id) {
          modal.classList.add('hidden');
          this.setActiveProfile(id);
        }
      });
    });

    modal.querySelectorAll('.profile-card-option').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-report-card') || e.target.closest('.switch-profile-btn')) return;
        e.preventDefault();
        e.stopPropagation();
        const id = card.getAttribute('data-id');
        if (id) {
          modal.classList.add('hidden');
          this.setActiveProfile(id);
        }
      });
    });

    modal.querySelectorAll('.btn-report-card').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const pId = btn.getAttribute('data-report-id');
        const pObj = this.profiles.find(p => p.id === pId);
        modal.classList.add('hidden');
        this.renderUserReportModal(pObj);
      });
    });

    const reportBtn = document.getElementById('openUserReportModalBtn');
    if (reportBtn) {
      reportBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        modal.classList.add('hidden');
        this.renderUserReportModal(this.getActiveProfile());
      });
    }

    const addBtn = document.getElementById('addNewChildModalBtn');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        modal.classList.add('hidden');
        this.renderOnboardingModal();
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  renderUserReportModal(profile = null) {
    let targetProfile = profile || this.getActiveProfile();
    if (!targetProfile && this.profiles.length > 0) {
      targetProfile = this.profiles[0];
    }
    if (!targetProfile) return;

    let modal = document.getElementById('userReportModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'userReportModal';
      modal.className = 'modal-overlay hidden';
      document.body.appendChild(modal);
    }

    const stats = this.getProfileStats(targetProfile);
    const totalPts = this.getTotalPoints(targetProfile);
    const pId = targetProfile.id;

    let unlockedMap = {};
    try {
      const achievementsKey = `${pId}_app_unlocked_achievements`;
      const achievementsStored = localStorage.getItem(achievementsKey);
      if (achievementsStored) unlockedMap = JSON.parse(achievementsStored);
    } catch (e) {}
    const unlockedCount = Object.keys(unlockedMap).length;

    const moduleNames = [
      { key: 'horas', name: 'Aprende as Horas', icon: '⏰', lsKey: 'time_teacher_score', minGoal: 50 },
      { key: 'dias', name: 'Dias da Semana', icon: '📅', lsKey: 'dias_score', minGoal: 30 },
      { key: 'meses', name: 'Os Meses do Ano', icon: '🗓️', lsKey: 'meses_score', minGoal: 30 },
      { key: 'estacoes', name: 'Estações do Ano', icon: '🍂', lsKey: 'estacoes_score', minGoal: 30 },
      { key: 'exame', name: 'Modo Exame Geral', icon: '📝', lsKey: 'exame_score', minGoal: 100 }
    ];

    const ALL_ACHIEVEMENTS = [
      { id: 'first_win', name: 'Primeiros Passos', icon: '🐣', desc: 'Primeiro desafio concluído!' },
      { id: 'dias_30', name: 'Mestre dos Dias', icon: '📅', desc: 'Alcançou 30 pontos em Dias.' },
      { id: 'meses_30', name: 'Mestre dos Meses', icon: '🗓️', desc: 'Alcançou 30 pontos em Meses.' },
      { id: 'estacoes_30', name: 'Mestre das Estações', icon: '🍂', desc: 'Alcançou 30 pontos em Estações.' },
      { id: 'exame_100', name: 'Campeão do Exame', icon: '🎓', desc: 'Completou um Exame com 100+ pts.' },
      { id: 'streak_5', name: 'Em Chamas!', icon: '🔥', desc: 'Sequência de 5 acertos seguidos.' },
      { id: 'streak_10', name: 'Super Sequência', icon: '⚡', desc: 'Sequência de 10 acertos seguidos.' },
      { id: 'score_100', name: 'Mestre das Horas', icon: '🏆', desc: 'Alcançou 100 pontos em Horas.' }
    ];

    modal.innerHTML = `
      <div class="modal-card glass-card user-report-modal-card">
        <div class="onboarding-header report-header">
          <div class="report-user-badge">
            <span class="report-user-av">${targetProfile.avatar}</span>
          </div>
          <h2>Histórico & Relatório de ${targetProfile.name}</h2>
          <p>Consulta o teu progresso detalhado em cada tema, acertos e medalhas conquistadas!</p>
        </div>

        <div class="onboarding-body report-modal-body">
          <!-- Summary Overview Banner -->
          <div class="report-summary-bar">
            <div class="stat-card">
              <span class="stat-icon">🏆</span>
              <div class="stat-content">
                <span class="stat-value">${totalPts}</span>
                <span class="stat-label">Pontos Totais</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">❓</span>
              <div class="stat-content">
                <span class="stat-value">${stats.totalAnswered}</span>
                <span class="stat-label">Respondidas</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">✅</span>
              <div class="stat-content">
                <span class="stat-value">${stats.totalCorrect}</span>
                <span class="stat-label">Acertos</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">🎯</span>
              <div class="stat-content">
                <span class="stat-value text-blue">${stats.accuracy}%</span>
                <span class="stat-label">Precisão</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">🏅</span>
              <div class="stat-content">
                <span class="stat-value">${unlockedCount}</span>
                <span class="stat-label">Conquistas</span>
              </div>
            </div>
          </div>

          <!-- Per-Page Detailed Progress Table -->
          <div class="report-section-title">📊 Progresso por Módulo / Página</div>
          <div class="report-modules-list">
            ${moduleNames.map(m => {
              const mStats = (stats.modules && stats.modules[m.key]) ? stats.modules[m.key] : { answered: 0, correct: 0 };
              const mAns = mStats.answered || 0;
              const mCor = mStats.correct || 0;
              const mPct = mAns > 0 ? Math.round((mCor / mAns) * 100) : 0;
              const mScore = parseInt(localStorage.getItem(`${pId}_${m.lsKey}`) || (targetProfile.scores ? targetProfile.scores[m.key] : 0) || '0', 10);
              
              let statusLabel = '🔴 Por Iniciar';
              let statusClass = 'status-por-iniciar';
              if (mScore >= m.minGoal) {
                statusLabel = '🟢 Completa';
                statusClass = 'status-completa';
              } else if (mScore > 0 || mAns > 0) {
                statusLabel = '🟡 Em Curso';
                statusClass = 'status-em-curso';
              }

              return `
                <div class="report-module-row">
                  <div class="mod-row-left">
                    <span class="mod-icon">${m.icon}</span>
                    <div class="mod-info">
                      <span class="mod-title">${m.name}</span>
                      <span class="mod-score-sub">Pontos: <strong>${mScore} pts</strong></span>
                    </div>
                  </div>

                  <div class="mod-row-metrics">
                    <div class="metric-pill">
                      <span class="metric-val">${mAns}</span>
                      <span class="metric-lbl">Perguntas</span>
                    </div>
                    <div class="metric-pill">
                      <span class="metric-val text-green">${mCor}</span>
                      <span class="metric-lbl">Acertos</span>
                    </div>
                    <div class="metric-pill">
                      <span class="metric-val text-blue">${mPct}%</span>
                      <span class="metric-lbl">Precisão</span>
                    </div>
                    <span class="status-badge ${statusClass}">${statusLabel}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Unlocked Achievements Section -->
          <div class="report-section-title">🎖️ Medalhas & Conquistas Desbloqueadas (${unlockedCount} / ${ALL_ACHIEVEMENTS.length})</div>
          <div class="report-achievements-grid">
            ${ALL_ACHIEVEMENTS.map(a => {
              const isUnlocked = !!unlockedMap[a.id];
              return `
                <div class="report-ach-card ${isUnlocked ? 'unlocked' : 'locked'}">
                  <span class="ach-card-icon">${a.icon}</span>
                  <div class="ach-card-text">
                    <span class="ach-card-name">${a.name}</span>
                    <span class="ach-card-desc">${isUnlocked ? a.desc : '🔒 Por desbloquear'}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="report-actions">
            <button id="backToProfilesBtn" class="btn-primary width-full style-back-profiles">
              🔙 Voltar à Seleção de Perfis
            </button>
            <button id="closeReportModalBtn" class="btn-secondary width-full">
              Fechar
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');

    const closeModal = () => modal.classList.add('hidden');
    const closeBtn = document.getElementById('closeReportModalBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    const backBtn = document.getElementById('backToProfilesBtn');
    if (backBtn) {
      backBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.add('hidden');
        this.renderProfileSwitcherModal();
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  renderLeaderboardModal() {
    let modal = document.getElementById('leaderboardModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'leaderboardModal';
      modal.className = 'modal-overlay hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'leadModalTitle');
      document.body.appendChild(modal);
    }

    // Sort profiles by Total Points descending
    const sorted = [...this.profiles].sort((a, b) => this.getTotalPoints(b) - this.getTotalPoints(a));

    modal.innerHTML = `
      <div class="modal-card glass-card leaderboard-modal-card">
        <div class="modal-header">
          <div class="lead-header-title">
            <span class="lead-icon">🥇</span>
            <h2>Quadro de Honra (Classificação)</h2>
          </div>
          <button id="closeLeadModalBtn" class="modal-close-btn">&times;</button>
        </div>

        <div class="modal-body lead-modal-body">
          ${sorted.length === 0 ? `<p class="empty-lead">Ainda não existem crianças registadas!</p>` : ''}

          <!-- Podium Top 3 -->
          ${sorted.length > 0 ? `
            <div class="podium-container">
              ${sorted[1] ? `
                <div class="podium-card silver">
                  <span class="podium-rank">🥈 2º Lugar</span>
                  <span class="podium-avatar">${sorted[1].avatar}</span>
                  <span class="podium-name">${sorted[1].name}</span>
                  <span class="podium-pts">${this.getTotalPoints(sorted[1])} pts</span>
                </div>
              ` : ''}

              <div class="podium-card gold">
                <span class="podium-rank">🥇 1º Lugar</span>
                <span class="podium-avatar">${sorted[0].avatar}</span>
                <span class="podium-name">${sorted[0].name}</span>
                <span class="podium-pts">${this.getTotalPoints(sorted[0])} pts</span>
              </div>

              ${sorted[2] ? `
                <div class="podium-card bronze">
                  <span class="podium-rank">🥉 3º Lugar</span>
                  <span class="podium-avatar">${sorted[2].avatar}</span>
                  <span class="podium-name">${sorted[2].name}</span>
                  <span class="podium-pts">${this.getTotalPoints(sorted[2])} pts</span>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <!-- Full Table -->
          <div class="lead-table">
            <div class="lead-table-header">
              <span>Posição</span>
              <span>Criança</span>
              <span>Pontos Totais</span>
              <span>Melhor Exame</span>
            </div>

            ${sorted.map((p, idx) => {
              const pts = this.getTotalPoints(p);
              const rankIcon = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
              return `
                <div class="lead-row ${idx < 3 ? 'top-three' : ''}">
                  <span class="lead-rank">${rankIcon}</span>
                  <span class="lead-child"><span class="lead-av">${p.avatar}</span> ${p.name}</span>
                  <span class="lead-pts">${pts} pts</span>
                  <span class="lead-exame">${p.scores ? (p.scores.exame || 0) : 0} pts</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <button id="closeLeadBtn" class="btn-primary width-full">
          Fechar Classificação
        </button>
      </div>
    `;

    modal.classList.remove('hidden');

    const closeModal = () => modal.classList.add('hidden');
    document.getElementById('closeLeadModalBtn').addEventListener('click', closeModal);
    document.getElementById('closeLeadBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

// Global Singleton
window.profiles = new ProfilesEngine();

document.addEventListener('DOMContentLoaded', () => {
  window.profiles.checkFirstAccess();

  // Bind top bar leaderboard button if present
  const leadNavBtn = document.getElementById('openLeaderboardBtn');
  if (leadNavBtn) {
    leadNavBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.profiles.renderLeaderboardModal();
    });
  }
});
