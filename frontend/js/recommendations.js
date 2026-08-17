/**
 * AI Recommendations Controller
 * Renders prioritized weakness remediation cards, skill gap analysis against company tiers, and action items.
 */

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadRecommendations();
  await loadSkillGapAnalysis();
});

async function loadRecommendations() {
  try {
    const recs = await ApiClient.request('/recommendations');
    renderRecommendationCards(recs || []);
  } catch (err) {
    console.warn('Fallback recommendations:', err);
    renderRecommendationCards([
      {
        id: 1,
        title: 'Revise & Practice: Time and Work',
        description: 'Master unit work rate equations, inverse proportionality, and pipes & cisterns shortcuts.',
        priority: 'high',
        target_topic: 'Time and Work',
        resource_link: 'https://www.geeksforgeeks.org/time-and-work-formulae-and-concepts/'
      },
      {
        id: 2,
        title: 'Revise & Practice: Operating Systems',
        description: 'Deep dive into Coffman deadlock conditions, page replacement algorithms, and semaphores.',
        priority: 'high',
        target_topic: 'Operating Systems',
        resource_link: 'https://www.geeksforgeeks.org/operating-systems/'
      },
      {
        id: 3,
        title: 'Foundation Practice: Arrays & Two Pointers',
        description: 'Solve standard competitive programming questions on two pointers and sliding window in Java.',
        priority: 'medium',
        target_topic: 'Arrays',
        resource_link: 'https://leetcode.com/tag/array/'
      }
    ]);
  }
}

function renderRecommendationCards(recs) {
  const container = document.getElementById('recommendations-grid');
  if (!container) return;

  if (recs.length === 0) {
    container.innerHTML = `
      <div class="glass-card" style="text-align: center; grid-column: 1 / -1; padding: 3rem;">
        <h3>🎉 Exceptional Performance!</h3>
        <p style="color: var(--text-secondary); margin-top: 0.5rem;">No critical weaknesses identified. You are performing well against placement benchmarks.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = recs.map(r => `
    <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
          <span class="badge ${r.priority === 'high' ? 'badge-danger' : 'badge-warning'}">${r.priority || 'high'} priority</span>
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">Topic: ${r.target_topic || 'Core'}</span>
        </div>
        <h3 style="font-size: 1.15rem; margin-bottom: 0.5rem;">${r.title}</h3>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6;">${r.description}</p>
      </div>
      <div style="margin-top: 1.5rem; display: flex; gap: 0.75rem;">
        <a href="${r.resource_link || '#'}" target="${r.resource_link?.startsWith('http') ? '_blank' : '_self'}" class="btn btn-primary btn-sm" style="flex: 1;">
          Study Guide ↗
        </a>
        <a href="${getCategoryTestUrl(r.target_topic)}" class="btn btn-secondary btn-sm">
          Practice Now
        </a>
      </div>
    </div>
  `).join('');
}

function getCategoryTestUrl(topic = '') {
  const t = topic.toLowerCase();
  if (t.includes('work') || t.includes('profit') || t.includes('percent')) return 'aptitude.html';
  if (t.includes('blood') || t.includes('syllogism') || t.includes('series')) return 'reasoning.html';
  if (t.includes('dbms') || t.includes('os') || t.includes('network') || t.includes('operating')) return 'technical.html';
  if (t.includes('array') || t.includes('string') || t.includes('tree') || t.includes('dp')) return 'coding.html';
  return 'aptitude.html';
}

async function loadSkillGapAnalysis() {
  try {
    const gapData = await ApiClient.request('/recommendations/skill-gap');
    renderSkillGapBreakdown(gapData);
  } catch (err) {
    console.warn('Skill gap analysis error:', err);
  }
}

function renderSkillGapBreakdown(gapData) {
  const container = document.getElementById('skill-gap-bars');
  if (!container || !gapData || !gapData.skills) return;

  const statusBadge = document.getElementById('overall-gap-status');
  if (statusBadge) {
    statusBadge.innerText = gapData.overall_status || 'Moderately Prepared';
  }

  const skills = gapData.skills;
  let html = '';

  for (const [key, val] of Object.entries(skills)) {
    const pct = Math.min(100, Math.max(0, val.current_score));
    const targetPct = val.target_score;
    const isMastered = val.status === 'Mastered';

    html += `
      <div style="margin-bottom: 1.25rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.35rem;">
          <span style="text-transform: capitalize; font-weight: 600;">${key}</span>
          <span style="color: ${isMastered ? 'var(--accent-emerald)' : 'var(--accent-amber)'}; font-weight: 600;">
            ${val.current_score}% / Target: ${targetPct}% (${val.status})
          </span>
        </div>
        <div style="height: 8px; background: var(--bg-tertiary); border-radius: 4px; overflow: hidden; position: relative;">
          <div style="width: ${pct}%; height: 100%; background: ${isMastered ? 'var(--accent-emerald)' : 'var(--gradient-brand)'}; border-radius: 4px;"></div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}
