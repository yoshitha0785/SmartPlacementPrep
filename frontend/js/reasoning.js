/**
 * Reasoning Test Controller
 */

let reasoningQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let timerSeconds = 600;
let timerInterval = null;
let testStartTime = Date.now();

document.addEventListener('DOMContentLoaded', async () => {
  await loadReasoningQuestions();
  setupReasoningControls();
  startReasoningTimer();
});

async function loadReasoningQuestions() {
  try {
    let questions = await ApiClient.request('/reasoning/questions');
    if (!questions || questions.length === 0) {
      questions = getFallbackReasoningQuestions();
    }
    reasoningQuestions = questions;
    renderPalette();
    renderQuestion();
  } catch {
    reasoningQuestions = getFallbackReasoningQuestions();
    renderPalette();
    renderQuestion();
  }
}

function startReasoningTimer() {
  const timerEl = document.getElementById('test-timer');
  if (!timerEl) return;

  timerInterval = setInterval(() => {
    timerSeconds--;
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    timerEl.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      submitReasoningTest();
    }
  }, 1000);
}

function renderPalette() {
  const palette = document.getElementById('question-palette');
  if (!palette) return;

  palette.innerHTML = reasoningQuestions.map((q, idx) => `
    <button 
      class="palette-btn ${idx === currentQuestionIndex ? 'current' : ''} ${userAnswers[q.id] ? 'answered' : ''}" 
      onclick="goToReasoningQuestion(${idx})"
    >
      ${idx + 1}
    </button>
  `).join('');
}

window.goToReasoningQuestion = function(idx) {
  currentQuestionIndex = idx;
  renderPalette();
  renderQuestion();
};

function renderQuestion() {
  const q = reasoningQuestions[currentQuestionIndex];
  if (!q) return;

  document.getElementById('q-title').innerText = q.title;
  document.getElementById('q-desc').innerText = q.description;
  document.getElementById('q-topic-badge').innerText = q.topic;
  document.getElementById('q-diff-badge').innerText = q.difficulty;
  document.getElementById('q-number').innerText = currentQuestionIndex + 1;
  document.getElementById('q-total').innerText = reasoningQuestions.length;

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
      onclick="selectReasoningOption(${q.id}, '${opt.key}')"
    >
      <span class="option-key">${opt.key}</span>
      <span class="option-text">${opt.text}</span>
    </div>
  `).join('');
}

window.selectReasoningOption = function(qId, optKey) {
  userAnswers[qId] = optKey;
  renderPalette();
  renderQuestion();
};

function setupReasoningControls() {
  document.getElementById('btn-next-q')?.addEventListener('click', () => {
    if (currentQuestionIndex < reasoningQuestions.length - 1) {
      goToReasoningQuestion(currentQuestionIndex + 1);
    }
  });

  document.getElementById('btn-prev-q')?.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      goToReasoningQuestion(currentQuestionIndex - 1);
    }
  });

  document.getElementById('btn-submit-test')?.addEventListener('click', () => {
    if (confirm('Submit Logical Reasoning Test?')) {
      submitReasoningTest();
    }
  });
}

async function submitReasoningTest() {
  clearInterval(timerInterval);
  const timeTaken = Math.floor((Date.now() - testStartTime) / 1000);

  const payload = {
    category: 'reasoning',
    time_taken_seconds: timeTaken,
    answers: reasoningQuestions.map(q => ({
      question_id: q.id,
      selected_option: userAnswers[q.id] || null,
      time_spent_seconds: 30
    }))
  };

  try {
    const res = await ApiClient.request('/reasoning/submit', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    sessionStorage.setItem('last_test_result', JSON.stringify(res));
    showToast('Test completed!', 'success');
    setTimeout(() => { window.location.href = 'results.html'; }, 800);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function getFallbackReasoningQuestions() {
  return [
    {
      id: 6,
      category: 'reasoning',
      topic: 'Blood Relations',
      title: 'Pointing to a Photograph',
      description: 'Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?',
      difficulty: 'easy',
      option_a: 'Mother',
      option_b: 'Sister',
      option_c: 'Grandmother',
      option_d: 'Aunt',
      correct_option: 'A'
    },
    {
      id: 7,
      category: 'reasoning',
      topic: 'Syllogisms',
      title: 'Statements and Conclusions',
      description: 'Statements: 1. All apples are fruits. 2. All fruits are healthy. Conclusions: I. All apples are healthy. II. Some healthy things are apples.',
      difficulty: 'easy',
      option_a: 'Only conclusion I follows',
      option_b: 'Only conclusion II follows',
      option_c: 'Neither I nor II follows',
      option_d: 'Both I and II follow',
      correct_option: 'D'
    }
  ];
}
