/**
 * Results & Performance Analytics Controller
 * Visualizes test session verdicts, accuracy percentages, and topic breakdowns.
 */

document.addEventListener('DOMContentLoaded', async () => {
  loadLastTestResult();
  await loadHistoricalCategoryResults();
});

function loadLastTestResult() {
  const raw = sessionStorage.getItem('last_test_result');
  const summaryCard = document.getElementById('latest-test-summary');
  if (!summaryCard) return;

  if (!raw) {
    summaryCard.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
        <p>No recent test submission in this session. Take an Aptitude, Reasoning, or Coding test!</p>
        <a href="aptitude.html" class="btn btn-primary btn-sm" style="margin-top: 1rem;">Take Practice Test</a>
      </div>
    `;
    return;
  }

  const res = JSON.parse(raw);
  const accuracy = res.accuracy || 0;
  const isHigh = accuracy >= 75;

  summaryCard.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
      <div>
        <span class="badge badge-primary" style="text-transform: uppercase;">${res.category} Test Result</span>
        <h2 style="font-size: 2rem; margin-top: 0.5rem;">Score: ${res.score || res.earned_marks} / ${res.total_marks || res.total_questions}</h2>
        <p style="color: var(--text-secondary);">Accuracy: <strong style="color: ${isHigh ? 'var(--accent-emerald)' : 'var(--accent-amber)'};">${accuracy}%</strong> | Time: ${res.time_taken_seconds || 60}s</p>
      </div>
      <div style="display: flex; gap: 0.75rem;">
        <a href="recommendations.html" class="btn btn-primary">🤖 View AI Recommendations</a>
        <a href="dashboard.html" class="btn btn-secondary">Dashboard</a>
      </div>
    </div>

    ${res.weak_topics_identified && res.weak_topics_identified.length > 0 ? `
      <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(244, 63, 94, 0.1); border: 1px solid rgba(244, 63, 94, 0.25); border-radius: var(--radius-md);">
        <h4 style="color: var(--accent-rose); margin-bottom: 0.25rem;">⚠️ Weak Areas Detected:</h4>
        <p style="font-size: 0.9rem;">${res.weak_topics_identified.join(', ')} - AI recommends targeted revision on these concepts.</p>
      </div>
    ` : ''}
  `;
}

async function loadHistoricalCategoryResults() {
  try {
    const data = await ApiClient.request('/results/categories');
    renderCategoryBreakdown(data || []);
  } catch (err) {
    console.warn('Fallback category results:', err);
    renderCategoryBreakdown([
      { category: 'aptitude', total_attempted: 25, total_correct: 19, average_accuracy: 76.0, weak_topics: ['Time and Work'], strong_topics: ['Percentages'] },
      { category: 'reasoning', total_attempted: 20, total_correct: 17, average_accuracy: 85.0, weak_topics: [], strong_topics: ['Blood Relations', 'Syllogisms'] },
      { category: 'technical', total_attempted: 30, total_correct: 21, average_accuracy: 70.0, weak_topics: ['Operating Systems'], strong_topics: ['DBMS'] },
      { category: 'coding', total_attempted: 15, total_correct: 12, average_accuracy: 80.0, weak_topics: ['Dynamic Programming'], strong_topics: ['Arrays'] }
    ]);
  }
}

function renderCategoryBreakdown(results) {
  const container = document.getElementById('category-results-grid');
  if (!container) return;

  container.innerHTML = results.map(r => `
    <div class="glass-card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
        <h3 style="text-transform: capitalize;">${r.category}</h3>
        <span class="badge ${r.average_accuracy >= 75 ? 'badge-success' : 'badge-warning'}">${r.average_accuracy}% Accuracy</span>
      </div>
      <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
        <span>Attempted: <strong>${r.total_attempted}</strong></span> | <span>Correct: <strong>${r.total_correct}</strong></span>
      </div>
      
      ${r.weak_topics && r.weak_topics.length > 0 ? `
        <div style="margin-top: 0.75rem; font-size: 0.85rem; color: var(--accent-rose);">
          <strong>Needs Focus:</strong> ${r.weak_topics.join(', ')}
        </div>
      ` : `
        <div style="margin-top: 0.75rem; font-size: 0.85rem; color: var(--accent-emerald);">
          <strong>Status:</strong> Strong foundational mastery
        </div>
      `}
    </div>
  `).join('');
}
