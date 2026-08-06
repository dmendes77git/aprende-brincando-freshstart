/* horas.js - Interactive Clock & Hours Module Engine */
/**
 * HTML5 Canvas Interactive Clock Engine with Drag-and-Drop Hands
 */
class InteractiveClock {
  constructor(canvasId, onChangeCallback) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.onChange = onChangeCallback;

    // State
    this.hour = 3;    // 1 to 24
    this.minute = 0;  // 0 to 59
    this.isPm = false;
    this.activeHand = null; // 'hour' | 'minute' | null

    this.initEvents();
    this.redraw();
  }

  setPmMode(isPm) {
    this.isPm = isPm;
    if (this.isPm && this.hour <= 12) {
      this.hour += 12;
    } else if (!this.isPm && this.hour > 12) {
      this.hour -= 12;
    }
    this.redraw();
    this.notifyChange();
  }

  setTime(hour, minute, isPm = null) {
    if (isPm !== null) this.isPm = isPm;
    this.hour = hour;
    this.minute = minute;
    this.redraw();
    this.notifyChange();
  }

  getFormattedDigitalStr() {
    let displayH = this.hour;
    if (this.isPm && displayH <= 12) displayH += 12;
    if (!this.isPm && displayH > 12) displayH -= 12;
    const hStr = String(displayH).padStart(2, '0');
    const mStr = String(this.minute).padStart(2, '0');
    return `${hStr}:${mStr}`;
  }

  notifyChange() {
    if (typeof this.onChange === 'function') {
      this.onChange({
        hour: this.hour,
        minute: this.minute,
        isPm: this.isPm,
        digitalStr: this.getFormattedDigitalStr()
      });
    }
  }

  redraw() {
    const width = this.canvas.width;
    const height = this.canvas.height;
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.44;

    this.ctx.clearRect(0, 0, width, height);

    // 1. Outer Shadow & Rim
    this.ctx.save();
    this.ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    this.ctx.shadowBlur = 20;
    this.ctx.shadowOffsetY = 10;

    this.ctx.beginPath();
    this.ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    this.ctx.fillStyle = this.isPm ? '#7c2d12' : '#1e3a8a';
    this.ctx.fill();
    this.ctx.restore();

    // Inner Face Gradient
    this.ctx.save();
    const faceGradient = this.ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 0.95);
    faceGradient.addColorStop(0, '#ffffff');
    faceGradient.addColorStop(1, '#f1f5f9');

    this.ctx.beginPath();
    this.ctx.arc(cx, cy, radius * 0.94, 0, Math.PI * 2);
    this.ctx.fillStyle = faceGradient;
    this.ctx.fill();
    this.ctx.restore();

    // 2. Minute & Hour Ticks
    for (let m = 0; m < 60; m++) {
      const angleRad = (Math.PI / 180) * (90 - m * 6);
      const isMajor = m % 5 === 0;

      const rOuter = radius * 0.90;
      const rInner = isMajor ? radius * 0.82 : radius * 0.86;

      const x1 = cx + rOuter * Math.cos(angleRad);
      const y1 = cy - rOuter * Math.sin(angleRad);
      const x2 = cx + rInner * Math.cos(angleRad);
      const y2 = cy - rInner * Math.sin(angleRad);

      this.ctx.beginPath();
      this.ctx.moveTo(x1, y1);
      this.ctx.lineTo(x2, y2);
      this.ctx.lineWidth = isMajor ? 3 : 1.5;
      this.ctx.strokeStyle = isMajor ? '#334155' : '#cbd5e1';
      this.ctx.stroke();
    }

    // 3. Number Labels (1-12 in AM, 13-24 in PM)
    const numFontSize = Math.max(16, Math.floor(radius * 0.13));
    this.ctx.font = `700 ${numFontSize}px 'Fredoka', sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillStyle = this.isPm ? '#c2410c' : '#1e3a8a';

    for (let h = 1; h <= 12; h++) {
      const displayNum = this.isPm ? h + 12 : h;
      const angleDeg = 90 - h * 30;
      const angleRad = (Math.PI / 180) * angleDeg;

      const rNum = radius * 0.70;
      const nx = cx + rNum * Math.cos(angleRad);
      const ny = cy - rNum * Math.sin(angleRad);

      this.ctx.fillText(displayNum, nx, ny);
    }

    // 4. Minute Hand (Blue - Long)
    const minAngleDeg = 90 - this.minute * 6;
    const minAngleRad = (Math.PI / 180) * minAngleDeg;
    const minLength = radius * 0.74;
    const mx = cx + minLength * Math.cos(minAngleRad);
    const my = cy - minLength * Math.sin(minAngleRad);

    this.ctx.save();
    this.ctx.shadowColor = 'rgba(59, 130, 246, 0.4)';
    this.ctx.shadowBlur = 8;
    this.ctx.beginPath();
    this.ctx.moveTo(cx, cy);
    this.ctx.lineTo(mx, my);
    this.ctx.lineWidth = Math.max(5, radius * 0.035);
    this.ctx.lineCap = 'round';
    this.ctx.strokeStyle = '#2563eb';
    this.ctx.stroke();
    this.ctx.restore();

    // 5. Hour Hand (Red - Short)
    const hour12 = this.hour % 12;
    const hourAngleDeg = 90 - (hour12 * 30 + this.minute * 0.5);
    const hourAngleRad = (Math.PI / 180) * hourAngleDeg;
    const hourLength = radius * 0.48;
    const hx = cx + hourLength * Math.cos(hourAngleRad);
    const hy = cy - hourLength * Math.sin(hourAngleRad);

    this.ctx.save();
    this.ctx.shadowColor = 'rgba(239, 68, 68, 0.4)';
    this.ctx.shadowBlur = 8;
    this.ctx.beginPath();
    this.ctx.moveTo(cx, cy);
    this.ctx.lineTo(hx, hy);
    this.ctx.lineWidth = Math.max(8, radius * 0.055);
    this.ctx.lineCap = 'round';
    this.ctx.strokeStyle = '#ef4444';
    this.ctx.stroke();
    this.ctx.restore();

    // 6. Center Pin
    this.ctx.beginPath();
    this.ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fill();

    this.ctx.beginPath();
    this.ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    this.ctx.fillStyle = '#1e293b';
    this.ctx.fill();
  }

  // Input Handling: Touch & Mouse Drag Detection
  initEvents() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    };

    const handleStart = (e) => {
      const pos = getPos(e);
      const cx = this.canvas.width / 2;
      const cy = this.canvas.height / 2;
      const dist = Math.hypot(pos.x - cx, pos.y - cy);
      const radius = Math.min(this.canvas.width, this.canvas.height) * 0.44;

      if (dist < radius * 0.55) {
        this.activeHand = 'hour';
      } else if (dist < radius * 1.1) {
        this.activeHand = 'minute';
      } else {
        this.activeHand = null;
      }

      if (this.activeHand) {
        this.updateHandPosition(pos);
      }
    };

    const handleMove = (e) => {
      if (this.activeHand) {
        e.preventDefault();
        const pos = getPos(e);
        this.updateHandPosition(pos);
      }
    };

    const handleEnd = () => {
      this.activeHand = null;
    };

    this.canvas.addEventListener('mousedown', handleStart);
    this.canvas.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);

    this.canvas.addEventListener('touchstart', handleStart, { passive: false });
    this.canvas.addEventListener('touchmove', handleMove, { passive: false });
    window.addEventListener('touchend', handleEnd);
  }

  updateHandPosition(pos) {
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height / 2;
    const dx = pos.x - cx;
    const dy = cy - pos.y; // Standard cartesian (Y up)

    let rad = Math.atan2(dy, dx);
    let deg = (180 / Math.PI) * rad;
    let clockDeg = (90 - deg + 360) % 360;

    if (this.activeHand === 'minute') {
      this.minute = Math.round(clockDeg / 6.0) % 60;
    } else if (this.activeHand === 'hour') {
      let selected12h = Math.floor(clockDeg / 30) % 12;
      if (selected12h === 0) selected12h = 12;

      if (this.isPm) {
        this.hour = selected12h + 12;
      } else {
        this.hour = selected12h;
      }
    }

    this.redraw();
    this.notifyChange();
  }
}


/**
 * Main Application Logic & Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Subsystems
  const fireworks = new FireworksEngine('fireworksCanvas');
  const audio = new AudioEngine();

  // State Variables
  let currentMode = 'practice'; // 'practice' | 'quiz' | 'timeattack'
  const getKey = (k) => (window.getUserStorageKey ? window.getUserStorageKey(k) : k);
  let score = parseInt(localStorage.getItem(getKey('time_teacher_score')) || '0', 10);
  let streak = 0;
  let alreadyScored = false;

  let targetHour = 15;
  let targetMinute = 0;

  // Quiz / Time Attack Variables
  let quizTimer = null;
  let quizTimeLeft = 60;

  // UI Elements
  const periodBadge = document.getElementById('periodBadge');
  const amPmToggleBtn = document.getElementById('amPmToggleBtn');
  const digitalTimeStr = document.getElementById('digitalTimeStr');
  const speakTimeBtn = document.getElementById('speakTimeBtn');
  const scoreValue = document.getElementById('scoreValue');
  const streakValue = document.getElementById('streakValue');

  // Mode Buttons
  const modePracticeBtn = document.getElementById('modePracticeBtn');
  const modeQuizBtn = document.getElementById('modeQuizBtn');
  const modeTimeAttackBtn = document.getElementById('modeTimeAttackBtn');

  // Panel Containers
  const practiceContainer = document.getElementById('practiceContainer');
  const quizContainer = document.getElementById('quizContainer');

  // Practice View Elements
  const challengePrompt = document.getElementById('challengePrompt');
  const checkAnswerBtn = document.getElementById('checkAnswerBtn');
  const nextChallengeBtn = document.getElementById('nextChallengeBtn');
  const feedbackMessage = document.getElementById('feedbackMessage');

  // Quiz View Elements
  const quizOptions = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const quizPromptText = document.getElementById('quizPromptText');
  const nextQuizBtn = document.getElementById('nextQuizBtn');
  const quizTimerBadge = document.getElementById('quizTimer');

  // --------------------------------------------------------------------------
  // Initialize Interactive Canvas Clock
  // --------------------------------------------------------------------------
  const clock = new InteractiveClock('clockCanvas', (timeData) => {
    digitalTimeStr.textContent = timeData.digitalStr;
    audio.playClickSound();
  });

  // AM/PM Toggle Button
  amPmToggleBtn.addEventListener('click', () => {
    const isPm = !clock.isPm;
    clock.setPmMode(isPm);

    if (isPm) {
      document.body.className = 'theme-pm';
      periodBadge.className = 'period-badge badge-pm';
      periodBadge.textContent = '🌙 Tarde/Noite / PM (13:00 - 24:00)';
      amPmToggleBtn.textContent = 'Mudar para AM ☀️';
    } else {
      document.body.className = 'theme-am';
      periodBadge.className = 'period-badge badge-am';
      periodBadge.textContent = '☀️ Manhã / AM (01:00 - 12:00)';
      amPmToggleBtn.textContent = 'Mudar para PM 🌙';
    }
  });

  // Speak Time Button
  speakTimeBtn.addEventListener('click', () => {
    audio.speakTimeInPortuguese(clock.hour, clock.minute, clock.isPm);
  });

  // --------------------------------------------------------------------------
  // Game Mode Switching
  // --------------------------------------------------------------------------
  const setGameMode = (mode) => {
    currentMode = mode;
    
    // Tab highlights
    modePracticeBtn.classList.toggle('active', mode === 'practice');
    modeQuizBtn.classList.toggle('active', mode === 'quiz');
    modeTimeAttackBtn.classList.toggle('active', mode === 'timeattack');

    // Container visibility
    practiceContainer.classList.toggle('active', mode === 'practice');
    quizContainer.classList.toggle('active', mode === 'quiz' || mode === 'timeattack');

    if (quizTimer) {
      clearInterval(quizTimer);
      quizTimer = null;
    }

    if (mode === 'practice') {
      quizTimerBadge.classList.add('hidden');
      generatePracticeChallenge();
    } else if (mode === 'quiz') {
      quizTimerBadge.classList.add('hidden');
      generateQuizQuestion();
    } else if (mode === 'timeattack') {
      quizTimerBadge.classList.remove('hidden');
      start60sTimeAttack();
    }
  };

  modePracticeBtn.addEventListener('click', () => setGameMode('practice'));
  modeQuizBtn.addEventListener('click', () => setGameMode('quiz'));
  modeTimeAttackBtn.addEventListener('click', () => setGameMode('timeattack'));

  // --------------------------------------------------------------------------
  // MODE 1: Practice Challenge (Set the Clock Hands)
  // --------------------------------------------------------------------------
  const sampleChallenges = [
    { hour: 3, minute: 0, isPm: false, desc: "3:00 da manhã" },
    { hour: 15, minute: 0, isPm: true, desc: "3:00 da tarde" },
    { hour: 8, minute: 30, isPm: false, desc: "8:30 da manhã" },
    { hour: 20, minute: 0, isPm: true, desc: "8:00 da noite" },
    { hour: 12, minute: 0, isPm: false, desc: "12:00 Meio-dia" },
    { hour: 14, minute: 30, isPm: true, desc: "2:30 da tarde" },
    { hour: 18, minute: 15, isPm: true, desc: "6:15 da tarde" },
    { hour: 9, minute: 45, isPm: false, desc: "9:45 da manhã" }
  ];

  const generatePracticeChallenge = () => {
    alreadyScored = false;
    hideFeedback(feedbackMessage);
    nextChallengeBtn.classList.add('hidden');

    const challenge = sampleChallenges[Math.floor(Math.random() * sampleChallenges.length)];
    targetHour = challenge.hour;
    targetMinute = challenge.minute;

    const displayHStr = String(targetHour).padStart(2, '0');
    const displayMStr = String(targetMinute).padStart(2, '0');

    challengePrompt.innerHTML = `Mova os ponteiros para mostrar <strong class="highlight-time">${displayHStr}:${displayMStr}</strong> (${challenge.desc})!`;
  };

  checkAnswerBtn.addEventListener('click', () => {
    const userHour = clock.hour;
    const userMinute = clock.minute;

    const normUserH = (userHour % 12 === 0) ? 12 : (userHour % 12);
    const normTargetH = (targetHour % 12 === 0) ? 12 : (targetHour % 12);

    if (normUserH === normTargetH && userMinute === targetMinute) {
      if (!alreadyScored) {
        score += 5;
        streak += 1;
        alreadyScored = true;
        updateScoreboard();

        // Auto-sync AM/PM mode on clock to match target period
        if ((targetHour >= 12) !== clock.isPm) {
          clock.setPmMode(targetHour >= 12);
        }

        if (window.profiles) {
          window.profiles.updateProfileScore('horas', score, streak);
          window.profiles.recordQuestionAttempt('horas', true);
        }
        if (window.achievements) window.achievements.checkCategoryProgress('Horas', score, streak);
        audio.playSuccessSound();
        fireworks.triggerFireworks();
        showFeedback(feedbackMessage, `✨ Muito bem! Acertaste e ganhaste +5 pontos!`, 'success');
        nextChallengeBtn.classList.remove('hidden');

        checkAchievements({
          isCorrect: true,
          hour: userHour,
          minute: userMinute,
          isPm: clock.isPm
        });
      } else {
        showFeedback(feedbackMessage, `🌟 Excelente! Já acertaste esta pergunta!`, 'success');
      }

      // Automatically progress to next random question after 1s
      setTimeout(() => {
        generatePracticeChallenge();
      }, 1000);
    } else {
      streak = 0;
      updateScoreboard();
      audio.playErrorSound();
      const targetStr = `${String(targetHour).padStart(2, '0')}:${String(targetMinute).padStart(2, '0')}`;
      const targetH12 = (targetHour % 12) === 0 ? 12 : (targetHour % 12);
      const targetMinNum = targetMinute === 0 ? 12 : (targetMinute / 5);
      const minLabel = targetMinute === 0 ? 'em ponto' : (targetMinute === 30 ? '30 min, "e meia"' : `${targetMinute} min`);
      const periodMode = targetHour >= 12 ? 'PM (Tarde/Noite)' : 'AM (Manhã)';

      const explanation = `❌ <strong>Ainda não está certo, mas vais conseguir!</strong><br><br>` +
        `<strong>💡 Passo a passo para acertar nas ${targetStr}:</strong><br><br>` +
        `1️⃣ <strong>Ponteiro VERMELHO (Horas):</strong> Coloca no número <strong>${targetH12}</strong>.<br>` +
        `2️⃣ <strong>Ponteiro AZUL (Minutos):</strong> Coloca no número <strong>${targetMinNum}</strong> (${minLabel}).<br>` +
        `3️⃣ <strong>Botão AM/PM:</strong> Seleciona o modo <strong>${periodMode}</strong>.`;

      showFeedback(feedbackMessage, explanation, 'error');
      nextChallengeBtn.classList.remove('hidden');
    }
  });

  nextChallengeBtn.addEventListener('click', generatePracticeChallenge);

  // --------------------------------------------------------------------------
  // MODE 2 & 3: Multiple Choice Quiz & Time Attack
  // --------------------------------------------------------------------------
  const generateQuizQuestion = () => {
    hideFeedback(quizFeedback);
    nextQuizBtn.classList.add('hidden');

    // Pick random hour and minute for clock
    const randomHour = Math.floor(Math.random() * 24) + 1;
    const randomMinute = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
    const isPm = randomHour > 12;

    clock.setTime(randomHour, randomMinute, isPm);

    const correctStr = clock.getFormattedDigitalStr();

    // Create 4 choices
    const choices = new Set([correctStr]);
    while (choices.size < 4) {
      const h = Math.floor(Math.random() * 24) + 1;
      const m = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
      const hStr = String(h).padStart(2, '0');
      const mStr = String(m).padStart(2, '0');
      choices.add(`${hStr}:${mStr}`);
    }

    const shuffledChoices = Array.from(choices).sort(() => Math.random() - 0.5);

    quizOptions.innerHTML = '';
    shuffledChoices.forEach(optionStr => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option-btn';
      btn.textContent = optionStr;
      btn.addEventListener('click', () => handleQuizSelection(optionStr, correctStr, btn));
      quizOptions.appendChild(btn);
    });
  };

  // --------------------------------------------------------------------------
  // Badges & Achievements System
  // --------------------------------------------------------------------------
  const BADGES = [
    { id: 'first_win', name: 'Primeiros Passos', icon: '🐣', desc: 'Completa o teu primeiro desafio com sucesso!' },
    { id: 'noon_master', name: 'Mestre do Meio-Dia', icon: '☀️', desc: 'Acerta no desafio das 12:00 (Meio-dia) ou 24:00 (Meia-noite).' },
    { id: 'night_explorer', name: 'Explorador da Noite', icon: '🌙', desc: 'Completa um desafio no modo Tarde/Noite (PM).' },
    { id: 'streak_5', name: 'Em Chamas!', icon: '🔥', desc: 'Alcança uma sequência de 5 acertos seguidos.' },
    { id: 'streak_10', name: 'Super Sequência', icon: '⚡', desc: 'Alcança uma sequência de 10 acertos seguidos.' },
    { id: 'score_100', name: 'Mestre das Horas', icon: '🏆', desc: 'Alcança 100 pontos no total.' },
    { id: 'speed_demon', name: 'Relâmpago', icon: '⏱️', desc: 'Consegue 50+ pontos no Modo Desafio 60s.' },
    { id: 'polyglot', name: 'Poliglota', icon: '🔊', desc: 'Ouve a pronúncia da hora em português 3 vezes.' }
  ];

  let unlockedBadges = JSON.parse(localStorage.getItem(getKey('time_teacher_unlocked_badges')) || '[]');
  let speakCounter = 0;

  const openBadgesBtn = document.getElementById('openBadgesBtn');
  const closeBadgesBtn = document.getElementById('closeBadgesBtn');
  const badgesModal = document.getElementById('badgesModal');
  const badgesGrid = document.getElementById('badgesGrid');
  const badgeCount = document.getElementById('badgeCount');
  const achievementToast = document.getElementById('achievementToast');
  const toastIcon = document.getElementById('toastIcon');
  const toastName = document.getElementById('toastName');

  let toastTimeout = null;

  const updateBadgesUI = () => {
    if (badgeCount) badgeCount.textContent = `${unlockedBadges.length}/${BADGES.length}`;

    if (badgesGrid) {
      badgesGrid.innerHTML = '';
      BADGES.forEach(badge => {
        const isUnlocked = unlockedBadges.includes(badge.id);
        const card = document.createElement('div');
        card.className = `badge-card ${isUnlocked ? 'unlocked' : 'locked'}`;

        card.innerHTML = `
          <div class="badge-icon-box">${badge.icon}</div>
          <div class="badge-info">
            <span class="badge-title">${badge.name}</span>
            <span class="badge-desc">${badge.desc}</span>
            <span class="badge-status">${isUnlocked ? '✓ Desbloqueada' : '🔒 Bloqueada'}</span>
          </div>
        `;
        badgesGrid.appendChild(card);
      });
    }
  };

  const unlockBadge = (badgeId) => {
    if (unlockedBadges.includes(badgeId)) return;

    const badge = BADGES.find(b => b.id === badgeId);
    if (!badge) return;

    unlockedBadges.push(badgeId);
    localStorage.setItem(getKey('time_teacher_unlocked_badges'), JSON.stringify(unlockedBadges));
    updateBadgesUI();

    // Trigger Toast Notification & Audio Fanfare
    if (audio) audio.playBadgeUnlockSound();
    if (fireworks) fireworks.triggerFireworks();

    if (toastIcon) toastIcon.textContent = badge.icon;
    if (toastName) toastName.textContent = badge.name;
    if (achievementToast) achievementToast.classList.remove('hidden');

    if (toastTimeout) clearTimeout(toastTimeout);
    if (achievementToast) {
      toastTimeout = setTimeout(() => {
        achievementToast.classList.add('hidden');
      }, 4000);
    }
  };

  const checkAchievements = (eventData = {}) => {
    // 1. Primeiros Passos
    if (score >= 5) unlockBadge('first_win');

    // 2. Mestre do Meio-Dia
    if (eventData.hour === 12 || eventData.hour === 24 || eventData.hour === 0) {
      if (eventData.minute === 0 && eventData.isCorrect) unlockBadge('noon_master');
    }

    // 3. Explorador da Noite
    if (eventData.isPm && eventData.isCorrect) unlockBadge('night_explorer');

    // 4 & 5. Streaks
    if (streak >= 5) unlockBadge('streak_5');
    if (streak >= 10) unlockBadge('streak_10');

    // 6. Mestre das Horas
    if (score >= 100) unlockBadge('score_100');

    // 7. Relâmpago
    if (eventData.isTimeAttackEnd && score >= 50) unlockBadge('speed_demon');

    // 8. Poliglota
    if (eventData.isSpeakClick) {
      speakCounter++;
      if (speakCounter >= 3) unlockBadge('polyglot');
    }
  };

  // Modal Event Listeners
  if (openBadgesBtn) {
    openBadgesBtn.addEventListener('click', () => {
      if (badgesModal) badgesModal.classList.remove('hidden');
    });
  }

  closeBadgesBtn.addEventListener('click', () => {
    badgesModal.classList.add('hidden');
  });

  badgesModal.addEventListener('click', (e) => {
    if (e.target === badgesModal) badgesModal.classList.add('hidden');
  });

  // Speak Time Button Event
  speakTimeBtn.addEventListener('click', () => {
    audio.speakTimeInPortuguese(clock.hour, clock.minute, clock.isPm);
    checkAchievements({ isSpeakClick: true });
  });

  const handleQuizSelection = (selectedStr, correctStr, selectedBtn) => {
    const buttons = quizOptions.querySelectorAll('.quiz-option-btn');
    buttons.forEach(b => b.disabled = true);

    if (selectedStr === correctStr) {
      selectedBtn.classList.add('correct');
      score += 10;
      streak += 1;
      updateScoreboard();
      if (window.profiles) {
        window.profiles.updateProfileScore('horas', score, streak);
        window.profiles.recordQuestionAttempt('horas', true);
      }
      audio.playSuccessSound();
      fireworks.triggerFireworks();
      showFeedback(quizFeedback, `🎉 Correto! Ganhaste +10 pontos!`, 'success');

      checkAchievements({
        isCorrect: true,
        hour: clock.hour,
        minute: clock.minute,
        isPm: clock.isPm
      });

      // Automatically progress to next random question after 1s
      setTimeout(() => {
        if (currentMode === 'quiz' || currentMode === 'timeattack') {
          generateQuizQuestion();
        }
      }, 1000);
    } else {
      selectedBtn.classList.add('wrong');
      buttons.forEach(b => {
        if (b.textContent === correctStr) b.classList.add('correct');
      });
      streak = 0;
      updateScoreboard();
      if (window.profiles) {
        window.profiles.recordQuestionAttempt('horas', false);
      }
      audio.playErrorSound();

      const [h, m] = correctStr.split(':').map(Number);
      const hour12 = (h % 12) === 0 ? 12 : (h % 12);
      const minNum = m === 0 ? 12 : (m / 5);
      const periodStr = h >= 12 ? 'Tarde/Noite (PM)' : 'Manhã (AM)';

      const explanation = `❌ <strong>Não foi desta vez! Vê como se lê este relógio:</strong><br><br>` +
        `<strong>💡 Passo a passo para descobrir a hora (${correctStr}):</strong><br><br>` +
        `1️⃣ <strong>Olha para o ponteiro VERMELHO (curto):</strong> Aponta para o <strong>${hour12}</strong> (Horas).<br>` +
        `2️⃣ <strong>Olha para o ponteiro AZUL (longo):</strong> Aponta para o <strong>${minNum}</strong> (${m} Minutos).<br>` +
        `3️⃣ <strong>Junta as duas partes:</strong> A resposta correta é <strong>${correctStr}</strong> (${periodStr})!`;

      showFeedback(quizFeedback, explanation, 'error');
      nextQuizBtn.classList.remove('hidden');
    }
  };

  const start60sTimeAttack = () => {
    score = 0;
    streak = 0;
    updateScoreboard();
    quizTimeLeft = 60;
    quizTimerBadge.textContent = `⏱️ ${quizTimeLeft}s`;

    generateQuizQuestion();

    quizTimer = setInterval(() => {
      quizTimeLeft--;
      quizTimerBadge.textContent = `⏱️ ${quizTimeLeft}s`;

      if (quizTimeLeft <= 0) {
        clearInterval(quizTimer);
        quizTimer = null;
        quizOptions.innerHTML = '';
        showFeedback(quizFeedback, `🏆 Fim do tempo! Pontuação Final: ${score} pontos!`, 'success');
        audio.playSuccessSound();
        fireworks.triggerFireworks();

        checkAchievements({ isTimeAttackEnd: true });
      }
    }, 1000);
  };

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  const updateScoreboard = () => {
    scoreValue.textContent = score;
    streakValue.textContent = `🔥 ${streak}`;
    checkAchievements();
  };

  const showFeedback = (el, htmlText, type) => {
    el.innerHTML = htmlText;
    el.className = `feedback-banner show ${type}`;
  };

  const hideFeedback = (el) => {
    el.innerHTML = '';
    el.className = 'feedback-banner';
  };

  // Initial Load
  updateBadgesUI();
  generatePracticeChallenge();
});

