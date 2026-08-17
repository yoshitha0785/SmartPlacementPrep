/**
 * Authentication Controller
 * Handles user login, registration, logout, and navbar user status rendering.
 */

document.addEventListener('DOMContentLoaded', () => {
  initAuthUI();
  setupLoginForm();
  setupRegisterForm();
});

function initAuthUI() {
  const user = ApiClient.getUser();
  const authContainer = document.getElementById('nav-auth-container');

  if (authContainer) {
    if (user) {
      authContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <a href="profile.html" class="nav-link" style="display: flex; align-items: center; gap: 0.4rem;">
            <span>👤</span>
            <span>${user.full_name || user.username}</span>
          </a>
          <button id="btn-logout" class="btn btn-secondary btn-sm">Logout</button>
        </div>
      `;
      document.getElementById('btn-logout')?.addEventListener('click', handleLogout);
    } else {
      authContainer.innerHTML = `
        <a href="login.html" class="btn btn-secondary btn-sm">Login</a>
        <a href="register.html" class="btn btn-primary btn-sm">Sign Up</a>
      `;
    }
  }
}

function handleLogout() {
  ApiClient.clearToken();
  showToast('Logged out successfully', 'info');
  setTimeout(() => {
    window.location.href = 'login.html';
  }, 500);
}

function setupLoginForm() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username_or_email').value.trim();
    const password = document.getElementById('password').value;
    const btn = document.getElementById('btn-login-submit');

    if (!username || !password) {
      showToast('Please enter your credentials.', 'error');
      return;
    }

    try {
      btn.disabled = true;
      btn.innerText = 'Signing in...';

      const data = await ApiClient.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username_or_email: username, password })
      });

      ApiClient.setToken(data.access_token);
      ApiClient.setUser(data.user);
      showToast('Login successful! Redirecting to Dashboard...', 'success');

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 800);
    } catch (err) {
      showToast(err.message || 'Login failed', 'error');
      btn.disabled = false;
      btn.innerText = 'Sign In';
    }
  });
}

function setupRegisterForm() {
  const regForm = document.getElementById('register-form');
  if (!regForm) return;

  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = document.getElementById('reg_fullname').value.trim();
    const email = document.getElementById('reg_email').value.trim();
    const username = document.getElementById('reg_username').value.trim();
    const password = document.getElementById('reg_password').value;
    const btn = document.getElementById('btn-register-submit');

    if (!fullName || !email || !username || !password) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    try {
      btn.disabled = true;
      btn.innerText = 'Creating account...';

      const user = await ApiClient.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ full_name: fullName, email, username, password })
      });

      // Auto login
      const authData = await ApiClient.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username_or_email: username, password })
      });

      ApiClient.setToken(authData.access_token);
      ApiClient.setUser(authData.user);
      showToast('Account created successfully! Welcome aboard.', 'success');

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    } catch (err) {
      showToast(err.message || 'Registration failed', 'error');
      btn.disabled = false;
      btn.innerText = 'Create Account';
    }
  });
}

function requireAuth() {
  const token = ApiClient.getToken();
  if (!token) {
    window.location.href = 'login.html';
  }
}
