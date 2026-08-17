/**
 * Aptitude Test Controller
 * Handles test question navigation, timer countdown, option selection, and score submission.
 */

let testQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {}; // { question_id: selected_option }
let timerSeconds = 600; // 10 minutes default
let timerInterval = null;
let testStartTime = Date.now();

document.addEventListener('DOMContentLoaded', async () => {
  await loadQuestions('aptitude');
  setupTestControls('aptitude');
  startTimer();
});

async function loadQuestions(category) {
  try {
    let questions = await ApiClient.request(`/${category}/questions`);
    if (!questions || questions.length === 0) {
      questions = getFallbackAptitudeQuestions();
    }
    testQuestions = questions;
    renderQuestionPalette();
    renderCurrentQuestion();
  } catch (err) {
    console.warn(`Fallback for ${category} questions:`, err);
    testQuestions = getFallbackAptitudeQuestions();
    renderQuestionPalette();
    renderCurrentQuestion();
  }
}

function startTimer() {
  const timerEl = document.getElementById('test-timer');
  if (!timerEl) return;

  timerInterval = setInterval(() => {
    timerSeconds--;
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    timerEl.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      showToast('Time is up! Submitting test automatically...', 'warning');
      submitTestSession('aptitude');
    }
  }, 1000);
}

function renderQuestionPalette() {
  const palette = document.getElementById('question-palette');
  if (!palette) return;

  palette.innerHTML = testQuestions.map((q, idx) => `
    <button 
      class="palette-btn ${idx === currentQuestionIndex ? 'current' : ''} ${userAnswers[q.id] ? 'answered' : ''}" 
      onclick="goToQuestion(${idx})"
      id="palette-btn-${idx}"
    >
      ${idx + 1}
    </button>
  `).join('');
}

window.goToQuestion = function(idx) {
  currentQuestionIndex = idx;
  renderQuestionPalette();
  renderCurrentQuestion();
};

function renderCurrentQuestion() {
  const q = testQuestions[currentQuestionIndex];
  if (!q) return;

  const titleEl = document.getElementById('q-title');
  const descEl = document.getElementById('q-desc');
  const topicEl = document.getElementById('q-topic-badge');
  const diffEl = document.getElementById('q-diff-badge');
  const numEl = document.getElementById('q-number');
  const totalEl = document.getElementById('q-total');
  const optionsContainer = document.getElementById('q-options-container');

  if (numEl) numEl.innerText = currentQuestionIndex + 1;
  if (totalEl) totalEl.innerText = testQuestions.length;
  if (topicEl) topicEl.innerText = q.topic;
  if (diffEl) diffEl.innerText = q.difficulty;
  if (titleEl) titleEl.innerText = q.title;
  if (descEl) descEl.innerText = q.description;

  const selectedOpt = userAnswers[q.id];
  const options = [
    { key: 'A', text: q.option_a },
    { key: 'B', text: q.option_b },
    { key: 'C', text: q.option_c },
    { key: 'D', text: q.option_d }
  ];

  if (optionsContainer) {
    optionsContainer.innerHTML = options.map(opt => `
      <div 
        class="quiz-option-card ${selectedOpt === opt.key ? 'selected' : ''}" 
        onclick="selectOption(${q.id}, '${opt.key}')"
      >
        <span class="option-key">${opt.key}</span>
        <span class="option-text">${opt.text}</span>
      </div>
    `).join('');
  }
}

window.selectOption = function(questionId, optionKey) {
  userAnswers[questionId] = optionKey;
  renderQuestionPalette();
  renderCurrentQuestion();
};

function setupTestControls(category) {
  const nextBtn = document.getElementById('btn-next-q');
  const prevBtn = document.getElementById('btn-prev-q');
  const submitBtn = document.getElementById('btn-submit-test');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentQuestionIndex < testQuestions.length - 1) {
        goToQuestion(currentQuestionIndex + 1);
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentQuestionIndex > 0) {
        goToQuestion(currentQuestionIndex - 1);
      }
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to finish and submit the test?')) {
        submitTestSession(category);
      }
    });
  }
}

async function submitTestSession(category) {
  clearInterval(timerInterval);
  const timeTaken = Math.floor((Date.now() - testStartTime) / 1000);

  const payload = {
    category,
    time_taken_seconds: timeTaken,
    answers: testQuestions.map(q => ({
      question_id: q.id,
      selected_option: userAnswers[q.id] || null,
      time_spent_seconds: 30
    }))
  };

  try {
    const res = await ApiClient.request(`/${category}/submit`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    sessionStorage.setItem('last_test_result', JSON.stringify(res));
    showToast('Test submitted successfully! Redirecting to results...', 'success');

    setTimeout(() => {
      window.location.href = 'results.html';
    }, 1000);
  } catch (err) {
    showToast('Failed to submit test: ' + err.message, 'error');
  }
}

function getFallbackAptitudeQuestions() {
  return [
    {
      id: 1,
      category: 'aptitude',
      topic: 'Time and Work',
      title: 'Combined Work Efficiency',
      description: 'A can complete a work in 12 days and B can complete the same work in 18 days. If they work together for 4 days, what fraction of the work is left unfinished?',
      difficulty: 'medium',
      marks: 2,
      option_a: '4/9',
      option_b: '5/9',
      option_c: '1/3',
      option_d: '2/3',
      correct_option: 'A'
    },
    {
      id: 2,
      category: 'aptitude',
      topic: 'Profit and Loss',
      title: 'Marked Price and Profit',
      description: 'A shopkeeper marks his goods 25% above the cost price and allows a discount of 10% for cash payment. What is his actual profit percentage?',
      difficulty: 'easy',
      marks: 1,
      option_a: '12.5%',
      option_b: '15%',
      option_c: '17.5%',
      option_d: '20%',
      correct_option: 'A'
    },
    {
      id: 3,
      category: 'aptitude',
      topic: 'Percentages',
      title: 'Compound Growth',
      description: 'The population of a town increases by 5% annually. If its present population is 80,000, what will be the population after 2 years?',
      difficulty: 'easy',
      marks: 1,
      option_a: '88,000',
      option_b: '88,200',
      option_c: '89,400',
      option_d: '86,400',
      correct_option: 'B'
    }
  ];
}
