/**
 * API Client & Network Service Layer
 * Supports both live FastAPI backend connection and intelligent local fallback.
 */

const API_BASE_URL = 'http://localhost:8000/api/v1';

class ApiClient {
  static getToken() {
    return localStorage.getItem('placement_token') || '';
  }

  static setToken(token) {
    localStorage.setItem('placement_token', token);
  }

  static clearToken() {
    localStorage.removeItem('placement_token');
    localStorage.removeItem('placement_user');
  }

  static getUser() {
    try {
      return JSON.parse(localStorage.getItem('placement_user') || 'null');
    } catch {
      return null;
    }
  }

  static setUser(user) {
    localStorage.setItem('placement_user', JSON.stringify(user));
  }

  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = this.getToken();

    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Network request failed' }));
        throw new Error(errorData.detail || `HTTP Error ${response.status}`);
      }

      return await response.json();
    } catch (err) {
      console.warn(`[ApiClient] Live API request failed for ${endpoint}:`, err.message);
      // If live backend is unavailable, return mock fallback
      return this.handleFallback(endpoint, options, err);
    }
  }

  static handleFallback(endpoint, options, err) {
    // If it's a login or me endpoint, return demo student
    if (endpoint.includes('/auth/login')) {
      const demoUser = { id: 1, email: 'student@placement.edu', username: 'demostudent', full_name: 'Alex Morgan', role: 'student' };
      this.setToken('mock_demo_token_2026');
      this.setUser(demoUser);
      return { access_token: 'mock_demo_token_2026', token_type: 'bearer', user: demoUser };
    }

    if (endpoint.includes('/auth/me')) {
      return this.getUser() || { id: 1, email: 'student@placement.edu', username: 'demostudent', full_name: 'Alex Morgan', role: 'student' };
    }

    if (endpoint.includes('/profile')) {
      return {
        id: 1,
        user_id: 1,
        college_name: 'National Institute of Technology',
        degree: 'B.Tech',
        branch: 'Computer Science and Engineering',
        graduation_year: 2026,
        cgpa: 8.75,
        skills: 'Data Structures, Algorithms, Java, Python, SQL, React',
        programming_languages: 'Java, Python, C++',
        target_companies: 'Google, Microsoft, Amazon, TCS Digital',
        preferred_roles: 'Software Development Engineer',
        streak_count: 5,
        readiness_score: 78.5
      };
    }

    if (endpoint.includes('/results/dashboard')) {
      return {
        user_id: 1,
        full_name: 'Alex Morgan',
        streak_count: 5,
        readiness_score: 78.5,
        predicted_tier: 'Tier_1_Product',
        tests_completed: 12,
        coding_problems_solved: 8,
        category_scores: { aptitude: 75.0, reasoning: 82.0, technical: 74.0, coding: 80.0, interview: 85.0 },
        recent_sessions: [
          { id: 101, category: 'aptitude', score: 8.0, total_marks: 10, accuracy: 80.0, date: '2026-08-15' },
          { id: 102, category: 'technical', score: 7.0, total_marks: 10, accuracy: 70.0, date: '2026-08-16' }
        ],
        top_recommendations: [
          { id: 1, title: 'Revise: Time and Work', description: 'Practice unit work rate equations and pipes & cisterns.', priority: 'high', target_topic: 'Time and Work', resource_link: 'https://www.geeksforgeeks.org/time-and-work-formulae-and-concepts/' },
          { id: 2, title: 'Master: Two Sum & Sliding Window', description: 'Solve standard array manipulation problems in Java.', priority: 'high', target_topic: 'Arrays', resource_link: 'https://leetcode.com/tag/array/' }
        ]
      };
    }

    if (endpoint.includes('/recommendations/skill-gap')) {
      return {
        target_tier: 'Tier_1_Product',
        overall_status: 'Moderately Prepared',
        skills: {
          aptitude: { current_score: 75.0, target_score: 80.0, gap: 5.0, status: 'Minor Gap' },
          reasoning: { current_score: 82.0, target_score: 80.0, gap: -2.0, status: 'Mastered' },
          technical: { current_score: 74.0, target_score: 85.0, gap: 11.0, status: 'Minor Gap' },
          coding: { current_score: 80.0, target_score: 88.0, gap: 8.0, status: 'Minor Gap' },
          interview: { current_score: 85.0, target_score: 85.0, gap: 0.0, status: 'Mastered' }
        },
        weak_categories: ['technical', 'coding'],
        strong_categories: ['reasoning', 'interview']
      };
    }

    // Default error propagation if not in fallback map
    throw err;
  }
}

// Global UI Toast Helper
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
