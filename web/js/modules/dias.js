/**
 * Days of the Week Module Controller
 * Performance & Accessibility Optimized: Event delegation, DocumentFragment, and ARIA live feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
  const fireworks = window.fireworks || new FireworksEngine('fireworksCanvas');
  const audio = window.audio || new AudioEngine();

  const DAYS = [
    { name: 'Segunda-feira', type: 'Útil', icon: '💼' },
    { name: 'Terça-feira', type: 'Útil', icon: '📖' },
    { name: 'Quarta-feira', type: 'Útil', icon: '✏️' },
    { name: 'Quinta-feira', type: 'Útil', icon: '🎒' },
    { name: 'Sexta-feira', type: 'Útil', icon: '🎨' },
    { name: 'Sábado', type: 'Fim de semana', icon: '⚽' },
    { name: 'Domingo', type: 'Fim de semana', icon: '🍦' }
  ];

  const getKey = (k) => (window.getUserStorageKey ? window.getUserStorageKey(k) : k);
  let score = parseInt(localStorage.getItem(getKey('dias_score')) || '0', 10);
  let streak = 0;

  const daysList = document.getElementById('daysList');
  const diasPrompt = document.getElementById('diasPrompt');
  const diasOptions = document.getElementById('diasOptions');
  const diasFeedback = document.getElementById('diasFeedback');
  const nextDiasBtn = document.getElementById('nextDiasBtn');
  const scoreValue = document.getElementById('scoreValue');
  const streakValue = document.getElementById('streakValue');

  // Accessibility: Setup ARIA live region for feedback banner
  if (diasFeedback) {
    diasFeedback.setAttribute('role', 'status');
    diasFeedback.setAttribute('aria-live', 'polite');
  }

  // Performance Optimization: DocumentFragment for rendering Days List
  if (daysList) {
    const fragment = document.createDocumentFragment();
    DAYS.forEach(day => {
      const item = document.createElement('div');
      item.className = 'day-card';
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', `${day.name}, dia ${day.type}`);
      item.innerHTML = `
        <span class="day-icon" aria-hidden="true">${day.icon}</span>
        <span class="day-name">${day.name}</span>
        <span class="day-type">${day.type}</span>
      `;
      fragment.appendChild(item);
    });
    daysList.appendChild(fragment);

    // Event Delegation for Days list audio
    daysList.addEventListener('click', (e) => {
      const card = e.target.closest('.day-card');
      if (card) {
        const dayName = card.querySelector('.day-name')?.textContent;
        if (dayName && audio) audio.speakText(dayName);
      }
    });

    daysList.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.day-card');
        if (card) {
          e.preventDefault();
          const dayName = card.querySelector('.day-name')?.textContent;
          if (dayName && audio) audio.speakText(dayName);
        }
      }
    });
  }

  const QUESTIONS = [
    { 
      prompt: 'Qual é o 1º dia da semana de trabalho?', 
      correct: 'Segunda-feira', 
      choices: ['Segunda-feira', 'Sábado', 'Quarta-feira', 'Domingo'], 
      explanation: '1️⃣ O fim de semana acaba no Domingo.<br>2️⃣ O primeiro dia em que as pessoas regressam ao trabalho e à escola é a <strong>Segunda-feira</strong>!<br>3️⃣ Os dias úteis continuam com Terça, Quarta, Quinta e Sexta.' 
    },
    { 
      prompt: 'Que dias formam o Fim de Semana?', 
      correct: 'Sábado e Domingo', 
      choices: ['Sábado e Domingo', 'Segunda e Terça', 'Quinta e Sexta', 'Quarta e Quinta'], 
      explanation: '1️⃣ Os dias de trabalho/escola vão de Segunda a Sexta.<br>2️⃣ Os 2 dias de descanso e passeio são o <strong>Sábado</strong> e o <strong>Domingo</strong>!<br>3️⃣ Por isso, o Fim de Semana é formado por <strong>Sábado e Domingo</strong>.' 
    },
    { 
      prompt: 'Que dia vem a seguir a Sexta-feira?', 
      correct: 'Sábado', 
      choices: ['Sábado', 'Quinta-feira', 'Domingo', 'Segunda-feira'], 
      explanation: '1️⃣ Contamos a semana: Quinta-feira ➔ Sexta-feira...<br>2️⃣ Logo a seguir à Sexta-feira começa o fim de semana com o <strong>Sábado</strong>!<br>3️⃣ A sequência é: Sexta-feira ➔ <strong>Sábado</strong> ➔ Domingo.' 
    },
    { 
      prompt: 'Que dia vem antes de Segunda-feira?', 
      correct: 'Domingo', 
      choices: ['Domingo', 'Sábado', 'Terça-feira', 'Sexta-feira'], 
      explanation: '1️⃣ A semana recomeça na Segunda-feira.<br>2️⃣ O dia de descanso imediatamente anterior é o <strong>Domingo</strong>!<br>3️⃣ A sequência é: <strong>Domingo</strong> ➔ Segunda-feira.' 
    },
    { 
      prompt: 'Quantos dias tem uma semana?', 
      correct: '7 dias', 
      choices: ['7 dias', '5 dias', '10 dias', '12 dias'], 
      explanation: '1️⃣ Dias de trabalho/escola (5 dias): Segunda, Terça, Quarta, Quinta e Sexta.<br>2️⃣ Dias do fim de semana (2 dias): Sábado e Domingo.<br>3️⃣ Soma total: 5 + 2 = <strong>7 dias</strong> numa semana inteira!' 
    }
  ];

  let currentQuestion = null;
  let selectedChoice = null;
  let selectedBtn = null;

  const checkDiasBtn = document.getElementById('checkDiasBtn');

  // Performance Optimization: Event Delegation on Quiz Options
  if (diasOptions) {
    diasOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-option-btn');
      if (!btn || btn.disabled) return;

      diasOptions.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedChoice = btn.textContent.trim();
      selectedBtn = btn;
    });
  }

  const generateQuestion = () => {
    selectedChoice = null;
    selectedBtn = null;
    diasFeedback.className = 'feedback-banner';
    diasFeedback.innerHTML = '';
    if (checkDiasBtn) checkDiasBtn.classList.remove('hidden');
    if (nextDiasBtn) nextDiasBtn.classList.add('hidden');

    currentQuestion = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    if (diasPrompt) diasPrompt.innerHTML = currentQuestion.prompt;

    const shuffled = [...currentQuestion.choices].sort(() => Math.random() - 0.5);
    if (diasOptions) {
      diasOptions.innerHTML = shuffled.map(choice => 
        `<button class="quiz-option-btn" type="button">${choice}</button>`
      ).join('');
    }
  };

  if (checkDiasBtn) {
    checkDiasBtn.addEventListener('click', () => {
      if (!selectedChoice) {
        showFeedback('💡 Escolhe uma resposta primeiro!', 'error');
        return;
      }
      handleAnswer(selectedChoice, selectedBtn);
    });
  }

  const handleAnswer = (choice, btn) => {
    const buttons = diasOptions.querySelectorAll('.quiz-option-btn');
    buttons.forEach(b => {
      b.disabled = true;
      b.classList.remove('selected');
    });

    if (checkDiasBtn) checkDiasBtn.classList.add('hidden');

    if (choice === currentQuestion.correct) {
      if (btn) btn.classList.add('correct');
      score += 10;
      streak += 1;
      localStorage.setItem(getKey('dias_score'), score);
      updateScore();
      if (window.profiles) {
        window.profiles.updateProfileScore('dias', score, streak);
        window.profiles.recordQuestionAttempt('dias', true);
      }
      if (window.achievements) window.achievements.checkCategoryProgress('Dias', score, streak);
      if (audio) audio.playSuccessSound();
      if (fireworks) fireworks.triggerFireworks();
      showFeedback('✨ Muito bem! Acertaste!', 'success');
      if (nextDiasBtn) nextDiasBtn.classList.add('hidden');

      setTimeout(() => {
        generateQuestion();
      }, 1000);
    } else {
      if (btn) btn.classList.add('wrong');
      buttons.forEach(b => {
        if (b.textContent.trim() === currentQuestion.correct) b.classList.add('correct');
      });
      streak = 0;
      updateScore();
      if (window.profiles) {
        window.profiles.recordQuestionAttempt('dias', false);
      }
      if (audio) audio.playErrorSound();
      const expHtml = `❌ <strong>Não foi desta vez! A resposta correta é ${currentQuestion.correct}.</strong><br><br><strong>💡 Passo a passo para aprender:</strong><br>${currentQuestion.explanation}`;
      showFeedback(expHtml, 'error');
      if (nextDiasBtn) nextDiasBtn.classList.remove('hidden');
    }
  };

  const updateScore = () => {
    if (scoreValue) scoreValue.textContent = score;
    if (streakValue) streakValue.textContent = `🔥 ${streak}`;
  };

  const showFeedback = (htmlMsg, type) => {
    if (diasFeedback) {
      diasFeedback.innerHTML = htmlMsg;
      diasFeedback.className = `feedback-banner show ${type}`;
    }
  };

  if (nextDiasBtn) nextDiasBtn.addEventListener('click', generateQuestion);

  updateScore();
  generateQuestion();
});
