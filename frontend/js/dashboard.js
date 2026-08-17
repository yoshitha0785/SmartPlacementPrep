/**
 * Dashboard Controller
 * Loads user readiness scores, category charts (Chart.js), and AI recommendations.
 */

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadDashboardData();
});

async function loadDashboardData() {
  try {
    const data = await ApiClient.request('/results/dashboard');
    renderMetrics(data);
    renderRadarChart(data.category_scores);
    renderRecommendations(data.top_recommendations);
    renderRecentSessions(data.recent_sessions);
  } catch (err) {
    console.error('Failed to load dashboard data:', err);
    showToast('Could not fetch latest performance data', 'error');
  }
}

function renderMetrics(data) {
  const welcomeName = document.getElementById('user-welcome-name');
  if (welcomeName) welcomeName.innerText = data.full_name || 'Student';

  const readinessScoreEl = document.getElementById('readiness-score-val');
  if (readinessScoreEl) readinessScoreEl.innerText = `${data.readiness_score}%`;

  const streakEl = document.getElementById('streak-count-val');
  if (streakEl) streakEl.innerText = `${data.streak_count} Days`;

  const testsEl = document.getElementById('tests-count-val');
  if (testsEl) testsEl.innerText = data.tests_completed || '0';

  const codingEl = document.getElementById('coding-solved-val');
  if (codingEl) codingEl.innerText = data.coding_problems_solved || '0';

  const tierBadge = document.getElementById('predicted-tier-badge');
  if (tierBadge) {
    tierBadge.innerText = (data.predicted_tier || 'Tier 1 Product').replace(/_/g, ' ');
  }
}

function renderRadarChart(scores = {}) {
  const canvas = document.getElementById('readiness-radar-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const categories = ['Aptitude', 'Reasoning', 'Technical', 'Coding', 'Interview'];
  const userValues = [
    scores.aptitude || 75,
    scores.reasoning || 80,
    scores.technical || 72,
    scores.coding || 80,
    scores.interview || 85
  ];
  const benchmarkValues = [80, 80, 85, 88, 85]; // Tier 1 Benchmark

  new Chart(canvas.getContext('2d'), {
    type: 'radar',
    data: {
      labels: categories,
      datasets: [
        {
          label: 'Your Current Mastery (%)',
          data: userValues,
          backgroundColor: 'rgba(99, 102, 241, 0.25)',
          borderColor: '#6366F1',
          borderWidth: 2,
          pointBackgroundColor: '#6366F1',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#6366F1'
        },
        {
          label: 'Tier-1 Target Benchmark (%)',
          data: benchmarkValues,
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          borderColor: '#06B6D4',
          borderWidth: 1.5,
          borderDash: [4, 4],
          pointBackgroundColor: '#06B6D4'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
          grid: { color: 'rgba(255, 255, 255, 0.08)' },
          pointLabels: {
            color: '#94A3B8',
            font: { family: 'Inter', size: 12, weight: '600' }
          },
          ticks: {
            backdropColor: 'transparent',
            color: '#64748B',
            stepSize: 20,
            beginAtZero: true,
            max: 100
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: '#F9FAFB',
            font: { family: 'Inter', size: 12 }
          }
        }
      }
    }
  });
}

function renderRecommendations(recommendations = []) {
  const container = document.getElementById('dashboard-recs-container');
  if (!container) return;

  if (recommendations.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
        <p>No active weaknesses detected! Keep practicing to stay sharp.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = recommendations.map(rec => `
    <div class="rec-item">
      <div class="rec-info">
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
          <span class="badge ${rec.priority === 'high' ? 'badge-danger' : 'badge-warning'}">${rec.priority || 'high'} priority</span>
          <h4>${rec.title}</h4>
        </div>
        <p>${rec.description}</p>
      </div>
      <a href="${rec.resource_link || 'recommendations.html'}" target="${rec.resource_link?.startsWith('http') ? '_blank' : '_self'}" class="btn btn-outline btn-sm">
        Practice →
      </a>
    </div>
  `).join('');
}

function renderRecentSessions(sessions = []) {
  const container = document.getElementById('recent-tests-table-body');
  if (!container) return;

  if (sessions.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 1.5rem; color: var(--text-muted);">
          No practice tests taken yet. Start with Aptitude or Coding!
        </td>
      </tr>
    `;
    return;
  }

  container.innerHTML = sessions.map(s => `
    <tr>
      <td style="padding: 0.85rem 1rem; text-transform: capitalize; font-weight: 600;">
        <span class="badge badge-primary">${s.category}</span>
      </td>
      <td style="padding: 0.85rem 1rem;">${s.score} / ${s.total_marks}</td>
      <td style="padding: 0.85rem 1rem;">
        <span style="color: ${s.accuracy >= 75 ? 'var(--accent-emerald)' : 'var(--accent-amber)'}; font-weight: 600;">
          ${s.accuracy}%
        </span>
      </td>
      <td style="padding: 0.85rem 1rem; color: var(--text-muted);">${s.date || 'Recent'}</td>
      <td style="padding: 0.85rem 1rem;">
        <a href="results.html" class="btn btn-secondary btn-sm">Review</a>
      </td>
    </tr>
  `).join('');
}
