/**
 * Coding Environment Controller
 * Manages problem catalog, Java code editor, test case runner, and submission verdicts.
 */

let currentProblems = [];
let selectedProblem = null;
let activeTestCaseIndex = 0;

document.addEventListener('DOMContentLoaded', async () => {
  setupEditorTabKey();
  await loadCodingProblems();
  setupCodingActions();
});

async function loadCodingProblems() {
  try {
    let problems = await ApiClient.request('/coding/problems');
    if (!problems || problems.length === 0) {
      problems = getFallbackCodingProblems();
    }
    currentProblems = problems;
    renderProblemSelector(problems);
    selectProblem(problems[0].id);
  } catch (err) {
    console.warn('Using fallback coding problems:', err);
    currentProblems = getFallbackCodingProblems();
    renderProblemSelector(currentProblems);
    selectProblem(currentProblems[0].id);
  }
}

function renderProblemSelector(problems) {
  const selectEl = document.getElementById('coding-problem-select');
  if (!selectEl) return;

  selectEl.innerHTML = problems.map(p => `
    <option value="${p.id}">${p.title} (${p.difficulty})</option>
  `).join('');

  selectEl.addEventListener('change', (e) => {
    selectProblem(parseInt(e.target.value));
  });
}

function selectProblem(problemId) {
  const problem = currentProblems.find(p => p.id === problemId);
  if (!problem) return;
  selectedProblem = problem;

  // Render problem details
  const titleEl = document.getElementById('problem-title');
  if (titleEl) titleEl.innerText = problem.title;

  const diffEl = document.getElementById('problem-difficulty-badge');
  if (diffEl) {
    diffEl.className = `badge ${problem.difficulty === 'easy' ? 'badge-success' : (problem.difficulty === 'hard' ? 'badge-danger' : 'badge-warning')}`;
    diffEl.innerText = problem.difficulty;
  }

  const descEl = document.getElementById('problem-description');
  if (descEl) descEl.innerText = problem.description;

  const constraintsEl = document.getElementById('problem-constraints');
  if (constraintsEl) constraintsEl.innerText = problem.constraints || 'Standard competitive programming bounds.';

  const inputFmtEl = document.getElementById('problem-input-format');
  if (inputFmtEl) inputFmtEl.innerText = problem.input_format || 'Standard input stream.';

  const outputFmtEl = document.getElementById('problem-output-format');
  if (outputFmtEl) outputFmtEl.innerText = problem.output_format || 'Standard output stream.';

  // Populate editor with starter code
  const editor = document.getElementById('code-editor');
  if (editor) {
    editor.value = problem.starter_code || `import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Write your solution here\n        \n    }\n}`;
  }

  renderTestCasePills();
}

function renderTestCasePills() {
  const container = document.getElementById('testcase-pills');
  if (!container || !selectedProblem) return;

  const testCases = selectedProblem.test_cases || [
    { id: 1, input_data: '4\n2 7 11 15\n9', expected_output: '0 1', is_hidden: false },
    { id: 2, input_data: '3\n3 2 4\n6', expected_output: '1 2', is_hidden: false }
  ];

  container.innerHTML = testCases.map((tc, idx) => `
    <button class="tc-pill ${idx === activeTestCaseIndex ? 'active' : ''}" onclick="switchTestCaseTab(${idx})">
      Case ${idx + 1} ${tc.is_hidden ? '🔒' : ''}
    </button>
  `).join('');

  showActiveTestCaseDetails(activeTestCaseIndex);
}

window.switchTestCaseTab = function(idx) {
  activeTestCaseIndex = idx;
  renderTestCasePills();
};

function showActiveTestCaseDetails(idx) {
  const inputEl = document.getElementById('tc-input-view');
  const expectedEl = document.getElementById('tc-expected-view');
  if (!selectedProblem) return;

  const testCases = selectedProblem.test_cases || [
    { input_data: '4\n2 7 11 15\n9', expected_output: '0 1', is_hidden: false },
    { input_data: '3\n3 2 4\n6', expected_output: '1 2', is_hidden: false }
  ];

  const tc = testCases[idx] || testCases[0];
  if (inputEl) inputEl.innerText = tc.is_hidden ? '[Hidden in Test Mode]' : tc.input_data;
  if (expectedEl) expectedEl.innerText = tc.is_hidden ? '[Hidden in Test Mode]' : tc.expected_output;
}

function setupCodingActions() {
  const runBtn = document.getElementById('btn-run-code');
  const submitBtn = document.getElementById('btn-submit-code');

  if (runBtn) {
    runBtn.addEventListener('click', handleRunCode);
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmitCode);
  }
}

async function handleRunCode() {
  const code = document.getElementById('code-editor').value;
  const consoleOutput = document.getElementById('console-output-view');
  const runBtn = document.getElementById('btn-run-code');

  if (!code.trim()) {
    showToast('Code editor is empty', 'error');
    return;
  }

  try {
    runBtn.disabled = true;
    runBtn.innerText = '⚙️ Running...';
    consoleOutput.innerText = 'Compiling and executing against sample test cases...';

    const res = await ApiClient.request('/coding/run', {
      method: 'POST',
      body: JSON.stringify({
        question_id: selectedProblem ? selectedProblem.id : 16,
        code,
        language: 'java'
      })
    });

    renderExecutionVerdict(res, consoleOutput);
  } catch (err) {
    consoleOutput.innerText = `Error: ${err.message}`;
    showToast('Execution error occurred', 'error');
  } finally {
    runBtn.disabled = false;
    runBtn.innerText = '▶ Run Code';
  }
}

async function handleSubmitCode() {
  const code = document.getElementById('code-editor').value;
  const consoleOutput = document.getElementById('console-output-view');
  const submitBtn = document.getElementById('btn-submit-code');

  if (!code.trim() || !selectedProblem) return;

  try {
    submitBtn.disabled = true;
    submitBtn.innerText = 'Submitting...';
    consoleOutput.innerText = 'Running against full suite of hidden test cases...';

    const res = await ApiClient.request('/coding/submit', {
      method: 'POST',
      body: JSON.stringify({
        question_id: selectedProblem.id,
        code,
        language: 'java'
      })
    });

    if (res.status === 'ACCEPTED') {
      showToast('🎉 All test cases passed! Accepted.', 'success');
      consoleOutput.innerHTML = `
        <div style="color: var(--accent-emerald); font-weight: 700; margin-bottom: 0.5rem;">
          ✔ ACCEPTED - Passed ${res.passed_test_cases}/${res.total_test_cases} Test Cases
        </div>
        <div>Runtime: ${res.execution_time_ms} ms</div>
      `;
    } else {
      showToast(`Verdict: ${res.status}`, 'error');
      consoleOutput.innerHTML = `
        <div style="color: var(--accent-rose); font-weight: 700; margin-bottom: 0.5rem;">
          ✕ ${res.status} (Passed ${res.passed_test_cases}/${res.total_test_cases})
        </div>
        <pre style="color: #F87171;">${res.compilation_error || 'Wrong answer on test case.'}</pre>
      `;
    }
  } catch (err) {
    consoleOutput.innerText = `Submission Error: ${err.message}`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerText = '🚀 Submit Solution';
  }
}

function renderExecutionVerdict(res, container) {
  if (res.overallStatus === 'COMPILATION_ERROR') {
    container.innerHTML = `
      <div style="color: var(--accent-rose); font-weight: 700; margin-bottom: 0.5rem;">
        ✕ Compilation Error
      </div>
      <pre style="color: #F87171; white-space: pre-wrap;">${res.compilationError}</pre>
    `;
    return;
  }

  const passed = res.passedCount;
  const total = res.totalCount;
  const isAllPassed = passed === total && total > 0;

  let casesHtml = (res.caseResults || []).map((cr, idx) => `
    <div style="margin-top: 0.5rem; padding: 0.5rem; background: var(--bg-tertiary); border-radius: 6px;">
      <div style="display: flex; justify-content: space-between; font-weight: 600;">
        <span>Case ${idx + 1}</span>
        <span style="color: ${cr.status === 'ACCEPTED' ? 'var(--accent-emerald)' : 'var(--accent-rose)'};">${cr.status}</span>
      </div>
      <div style="color: var(--text-muted); font-size: 0.8rem;">Input: ${cr.input} | Expected: ${cr.expectedOutput}</div>
      <div style="color: var(--text-primary); font-size: 0.8rem;">Output: ${cr.actualOutput || cr.errorMessage}</div>
    </div>
  `).join('');

  container.innerHTML = `
    <div style="color: ${isAllPassed ? 'var(--accent-emerald)' : 'var(--accent-amber)'}; font-weight: 700;">
      ${isAllPassed ? '✔ All Sample Cases Passed' : `Sample Cases: ${passed}/${total} Passed`} (${res.executionTimeMs} ms)
    </div>
    ${casesHtml}
  `;
}

function setupEditorTabKey() {
  const textarea = document.getElementById('code-editor');
  if (!textarea) return;

  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = textarea.value.substring(0, start) + '    ' + textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 4;
    }
  });
}

function getFallbackCodingProblems() {
  return [
    {
      id: 16,
      category: 'coding',
      topic: 'Arrays',
      title: 'Two Sum Target Problem',
      description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume each input would have exactly one solution.',
      difficulty: 'easy',
      constraints: '2 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9',
      input_format: 'First line contains integer N.\nSecond line contains N integers.\nThird line contains target.',
      output_format: 'Print indices separated by space.',
      starter_code: 'import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for(int i=0; i<n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        \n        // Write solution here\n        \n    }\n}',
      test_cases: [
        { id: 1, input_data: '4\n2 7 11 15\n9', expected_output: '0 1', is_hidden: false },
        { id: 2, input_data: '3\n3 2 4\n6', expected_output: '1 2', is_hidden: false }
      ]
    },
    {
      id: 17,
      category: 'coding',
      topic: 'Strings',
      title: 'Valid Palindrome String',
      description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.',
      difficulty: 'easy',
      constraints: '1 <= s.length <= 2 * 10^5',
      input_format: 'A single line string S.',
      output_format: 'Print true or false.',
      starter_code: 'import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        \n        // Write code here\n        \n    }\n}',
      test_cases: [
        { id: 3, input_data: 'A man, a plan, a canal: Panama', expected_output: 'true', is_hidden: false },
        { id: 4, input_data: 'race a car', expected_output: 'false', is_hidden: false }
      ]
    }
  ];
}
