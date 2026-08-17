/**
 * Profile Controller
 * Manages student academic details, skills, target companies, and resume updates.
 */

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadProfile();
  setupProfileForm();
});

async function loadProfile() {
  try {
    const profile = await ApiClient.request('/profile');
    populateProfileForm(profile);
  } catch (err) {
    console.error('Failed to load profile:', err);
    showToast('Failed to load profile details', 'error');
  }
}

function populateProfileForm(p) {
  if (!p) return;

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val || '';
  };

  setVal('college_name', p.college_name);
  setVal('degree', p.degree);
  setVal('branch', p.branch);
  setVal('graduation_year', p.graduation_year);
  setVal('cgpa', p.cgpa);
  setVal('skills', p.skills);
  setVal('programming_languages', p.programming_languages);
  setVal('target_companies', p.target_companies);
  setVal('preferred_roles', p.preferred_roles);
  setVal('bio', p.bio);

  const streakEl = document.getElementById('profile-streak-badge');
  if (streakEl) streakEl.innerText = `${p.streak_count || 0} Day Streak 🔥`;

  const readinessEl = document.getElementById('profile-readiness-badge');
  if (readinessEl) readinessEl.innerText = `${p.readiness_score || 0}% Readiness`;
}

function setupProfileForm() {
  const form = document.getElementById('profile-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('btn-save-profile');

    const payload = {
      college_name: document.getElementById('college_name').value.trim(),
      degree: document.getElementById('degree').value.trim(),
      branch: document.getElementById('branch').value.trim(),
      graduation_year: parseInt(document.getElementById('graduation_year').value) || null,
      cgpa: parseFloat(document.getElementById('cgpa').value) || 0.0,
      skills: document.getElementById('skills').value.trim(),
      programming_languages: document.getElementById('programming_languages').value.trim(),
      target_companies: document.getElementById('target_companies').value.trim(),
      preferred_roles: document.getElementById('preferred_roles').value.trim(),
      bio: document.getElementById('bio').value.trim()
    };

    try {
      btn.disabled = true;
      btn.innerText = 'Saving Changes...';

      await ApiClient.request('/profile', {
        method: 'PUT',
        body: JSON.stringify(payload)
      });

      showToast('Profile updated successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update profile', 'error');
    } finally {
      btn.disabled = false;
      btn.innerText = 'Save Profile';
    }
  });
}
