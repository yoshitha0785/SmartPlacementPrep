/**
 * Mock Interview Practice Controller
 * Audio recording simulation and AI response evaluation.
 */

let interviewQuestions = [];
let activeIndex = 0;
let isRecording = false;
let recordingSeconds = 0;
let recInterval = null;

document.addEventListener('DOMContentLoaded', async () => {
  await loadInterviewQuestions();
  setupInterviewActions();
});

async function loadInterviewQuestions() {
  try {
    let questions = await ApiClient.request('/interview/questions');
    if (!questions || questions.length === 0) {
      questions = getFallbackInterviewQuestions();
    }
    interviewQuestions = questions;
    renderInterviewQuestionSelector();
    showInterviewQuestion(0);
  } catch {
    interviewQuestions = getFallbackInterviewQuestions();
    renderInterviewQuestionSelector();
    showInterviewQuestion(0);
  }
}

function renderInterviewQuestionSelector() {
  const selectEl = document.getElementById('interview-q-select');
  if (!selectEl) return;

  selectEl.innerHTML = interviewQuestions.map((q, idx) => `
    <option value="${idx}">${q.title} (${q.topic})</option>
  `).join('');

  selectEl.addEventListener('change', (e) => {
    showInterviewQuestion(parseInt(e.target.value));
  });
}

function showInterviewQuestion(idx) {
  activeIndex = idx;
  const q = interviewQuestions[idx];
  if (!q) return;

  document.getElementById('interview-q-title').innerText = q.title;
  document.getElementById('interview-q-desc').innerText = q.description;
  document.getElementById('interview-q-topic').innerText = q.topic;
  document.getElementById('interview-q-diff').innerText = q.difficulty;
  
  // Clear evaluation feedback
  const feedbackCard = document.getElementById('interview-evaluation-card');
  if (feedbackCard) feedbackCard.style.display = 'none';
  
  const textInput = document.getElementById('interview-transcript-input');
  if (textInput) textInput.value = '';
}

function setupInterviewActions() {
  const micBtn = document.getElementById('btn-record-mic');
  const evaluateBtn = document.getElementById('btn-evaluate-response');

  if (micBtn) {
    micBtn.addEventListener('click', toggleRecording);
  }

  if (evaluateBtn) {
    evaluateBtn.addEventListener('click', handleEvaluateResponse);
  }
}

function toggleRecording() {
  const micBtn = document.getElementById('btn-record-mic');
  const timerText = document.getElementById('rec-timer-text');
  const transcriptInput = document.getElementById('interview-transcript-input');

  if (!isRecording) {
    isRecording = true;
    recordingSeconds = 0;
    micBtn.className = 'btn btn-primary';
    micBtn.innerHTML = '⏹ Stop Recording';
    showToast('Recording started... Speak clearly into your mic.', 'info');

    recInterval = setInterval(() => {
      recordingSeconds++;
      if (timerText) timerText.innerText = `Recording: ${recordingSeconds}s`;
    }, 1000);

  } else {
    isRecording = false;
    clearInterval(recInterval);
    micBtn.className = 'btn btn-secondary';
    micBtn.innerHTML = '🎙 Start Speaking (Mic)';
    if (timerText) timerText.innerText = `Recorded ${recordingSeconds}s`;

    // Simulated speech to text transcript
    if (transcriptInput && !transcriptInput.value.trim()) {
      transcriptInput.value = "Hello, I am a computer science student passionate about software engineering and scalable systems. In my projects, I have implemented REST APIs using Java and FastAPI, along with database optimizations. I led our college technical team and solved over 200 coding problems. I am eager to contribute to your engineering organization.";
      showToast('Audio transcribed successfully! You can edit before evaluation.', 'success');
    }
  }
}

async function handleEvaluateResponse() {
  const transcript = document.getElementById('interview-transcript-input').value.trim();
  const q = interviewQuestions[activeIndex];
  const evalCard = document.getElementById('interview-evaluation-card');
  const btn = document.getElementById('btn-evaluate-response');

  if (!transcript) {
    showToast('Please speak or type your response first.', 'error');
    return;
  }

  try {
    btn.disabled = true;
    btn.innerText = '🤖 AI Evaluating...';

    const res = await ApiClient.request('/interview/evaluate', {
      method: 'POST',
      body: JSON.stringify({
        question_id: q ? q.id : 18,
        transcript_text: transcript
      })
    });

    renderEvaluation(res);
  } catch (err) {
    showToast(err.message || 'Evaluation failed', 'error');
  } finally {
    btn.disabled = false;
    btn.innerText = '✨ Evaluate with AI';
  }
}

function renderEvaluation(data) {
  const evalCard = document.getElementById('interview-evaluation-card');
  if (!evalCard) return;

  evalCard.style.display = 'block';
  document.getElementById('eval-score').innerText = `${data.overall_score}%`;
  document.getElementById('eval-coverage').innerText = `${data.keyword_coverage}%`;
  document.getElementById('eval-clarity').innerText = `${data.clarity_and_length_score}%`;
  document.getElementById('eval-model-answer').innerText = data.sample_model_answer || 'N/A';
  document.getElementById('eval-key-points').innerText = data.key_evaluation_points || 'N/A';

  const feedbackList = document.getElementById('eval-feedback-list');
  if (feedbackList && data.feedback) {
    feedbackList.innerHTML = data.feedback.map(fb => `<li>${fb}</li>`).join('');
  }

  evalCard.scrollIntoView({ behavior: 'smooth' });
}

function getFallbackInterviewQuestions() {
  return [
    {
      id: 18,
      category: 'interview',
      topic: 'HR & Behavioral',
      title: 'Tell Me About Yourself',
      description: 'How would you introduce yourself concisely and professionally in a campus placement interview?',
      difficulty: 'easy',
      key_points: 'intro, degree, skills, projects, goals',
      sample_answer: 'Good morning. My name is Alex Morgan, pursuing B.Tech in CSE with an 8.75 CGPA. I have strong foundations in Java, algorithms, and full-stack development.'
    }
  ];
}
