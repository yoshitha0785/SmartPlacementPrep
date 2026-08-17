/**
 * Technical MCQs Test Controller
 */

let techQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let timerSeconds = 600;
let timerInterval = null;
let testStartTime = Date.now();

document.addEventListener('DOMContentLoaded', async () => {
  await loadTechQuestions();
  setupTechControls();
  startTechTimer();
});

async function loadTechQuestions() {
  try {
    let questions = await ApiClient.request('/technical/questions');
    if (!questions || questions.length === 0) {
      questions = getFallbackTechQuestions();
    }
    techQuestions = questions;
    renderPalette();
    renderQuestion();
  } catch {
    techQuestions = getFallbackTechQuestions();
    renderPalette();
    renderQuestion();
  }
}

function startTechTimer() {
  const timerEl = document.getElementById('test-timer');
  if (!timerEl) return;

  timerInterval = setInterval(() => {
    timerSeconds--;
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    timerEl.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      submitTechTest();
    }
  }, 1000);
}

function renderPalette() {
  const palette = document.getElementById('question-palette');
  if (!palette) return;

  palette.innerHTML = techQuestions.map((q, idx) => `
    <button 
      class="palette-btn ${idx === currentQuestionIndex ? 'current' : ''} ${userAnswers[q.id] ? 'answered' : ''}" 
      onclick="goToTechQuestion(${idx})"
    >
      ${idx + 1}
    </button>
  `).join('');
}

window.goToTechQuestion = function(idx) {
  currentQuestionIndex = idx;
  renderPalette();
  renderQuestion();
};

function renderQuestion() {
  const q = techQuestions[currentQuestionIndex];
  if (!q) return;

  document.getElementById('q-title').innerText = q.title;
  document.getElementById('q-desc').innerText = q.description;
  document.getElementById('q-topic-badge').innerText = q.topic;
  document.getElementById('q-diff-badge').innerText = q.difficulty;
  document.getElementById('q-number').innerText = currentQuestionIndex + 1;
  document.getElementById('q-total').innerText = techQuestions.length;

  const selectedOpt = userAnswers[q.id];
  const options = [
    { key: 'A', text: q.option_a },
    { key: 'B', text: q.option_b },
    { key: 'C', text: q.option_c },
    { key: 'D', text: q.option_d }
  ];

  document.getElementById('q-options-container').innerHTML = options.map(opt => `
    <div 
      class="quiz-option-card ${selectedOpt === opt.key ? 'selected' : ''}" 
      onclick="selectTechOption(${q.id}, '${opt.key}')"
    >
      <span class="option-key">${opt.key}</span>
      <span class="option-text">${opt.text}</span>
    </div>
  `).join('');
}

window.selectTechOption = function(qId, optKey) {
  userAnswers[qId] = optKey;
  renderPalette();
  renderQuestion();
};

function setupTechControls() {
  document.getElementById('btn-next-q')?.addEventListener('click', () => {
    if (currentQuestionIndex < techQuestions.length - 1) {
      goToTechQuestion(currentQuestionIndex + 1);
    }
  });

  document.getElementById('btn-prev-q')?.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      goToTechQuestion(currentQuestionIndex - 1);
    }
  });

  document.getElementById('btn-submit-test')?.addEventListener('click', () => {
    if (confirm('Submit Core CS Technical Test?')) {
      submitTechTest();
    }
  });
}

async function submitTechTest() {
  clearInterval(timerInterval);
  const timeTaken = Math.floor((Date.now() - testStartTime) / 1000);

  const payload = {
    category: 'technical',
    time_taken_seconds: timeTaken,
    answers: techQuestions.map(q => ({
      question_id: q.id,
      selected_option: userAnswers[q.id] || null,
      time_spent_seconds: 30
    }))
  };

  try {
    const res = await ApiClient.request('/technical/submit', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    sessionStorage.setItem('last_test_result', JSON.stringify(res));
    showToast('Technical Test Submitted!', 'success');
    setTimeout(() => { window.location.href = 'results.html'; }, 800);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function getFallbackTechQuestions() {
  return [
    {
      id: 11,
      category: 'technical',
      topic: 'DBMS',
      title: 'ACID Properties',
      description: 'Which property of ACID ensures that concurrent execution of transactions leaves the database in the same state as if transactions were executed sequentially?',
      difficulty: 'medium',
      option_a: 'Atomicity',
      option_b: 'Consistency',
      option_c: 'Isolation',
      option_d: 'Durability',
      correct_option: 'C'
    },
    {
      id: 12,
      category: 'technical',
      topic: 'Operating Systems',
      title: 'Deadlock Conditions',
      description: 'Which of the following is NOT one of Coffman\'s four conditions necessary for deadlock to occur?',
      difficulty: 'easy',
      option_a: 'Mutual Exclusion',
      option_b: 'Preemption Allowed',
      option_c: 'Hold and Wait',
      option_d: 'Circular Wait',
      correct_option: 'B'
    }
  ];
}
