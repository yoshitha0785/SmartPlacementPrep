-- ==============================================================================
-- SMART PLACEMENT PREPARATION SYSTEM - DATABASE SCHEMA
-- Compatible with SQLite and PostgreSQL
-- ==============================================================================

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(50) DEFAULT 'student',
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. STUDENT PROFILES TABLE
CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE NOT NULL,
    college_name VARCHAR(200),
    degree VARCHAR(100),
    branch VARCHAR(100),
    graduation_year INTEGER,
    cgpa REAL DEFAULT 0.0,
    skills TEXT, -- Comma-separated or JSON list of skills
    programming_languages TEXT, -- Comma-separated (e.g. Java, Python, C++)
    target_companies TEXT, -- Comma-separated (e.g. Google, Amazon, TCS, Infosys)
    preferred_roles TEXT, -- Software Engineer, Data Analyst, etc.
    resume_url VARCHAR(500),
    bio TEXT,
    streak_count INTEGER DEFAULT 0,
    readiness_score REAL DEFAULT 0.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. QUESTIONS TABLE (Supports Aptitude, Reasoning, Technical, Coding, Interview)
CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category VARCHAR(50) NOT NULL, -- 'aptitude', 'reasoning', 'technical', 'coding', 'interview'
    topic VARCHAR(100) NOT NULL, -- 'Time and Work', 'DBMS', 'Array', 'HR'
    subtopic VARCHAR(100),
    title VARCHAR(300) NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(20) DEFAULT 'medium', -- 'easy', 'medium', 'hard'
    marks INTEGER DEFAULT 1,
    time_limit_seconds INTEGER DEFAULT 60,
    
    -- MCQ Fields (Used for aptitude, reasoning, technical)
    option_a TEXT,
    option_b TEXT,
    option_c TEXT,
    option_d TEXT,
    correct_option VARCHAR(10), -- 'A', 'B', 'C', 'D'
    explanation TEXT,

    -- Coding Specific Fields
    starter_code TEXT,
    solution_code TEXT,
    language VARCHAR(50) DEFAULT 'java',
    constraints TEXT,
    input_format TEXT,
    output_format TEXT,

    -- Interview Specific Fields
    sample_answer TEXT,
    key_points TEXT, -- JSON or comma-separated list of evaluating points

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. TEST CASES (For Coding Problems)
CREATE TABLE IF NOT EXISTS test_cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question_id INTEGER NOT NULL,
    input_data TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    is_hidden BOOLEAN DEFAULT 0,
    explanation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- 5. TEST SESSIONS
CREATE TABLE IF NOT EXISTS test_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    category VARCHAR(50) NOT NULL,
    total_questions INTEGER DEFAULT 0,
    score REAL DEFAULT 0.0,
    total_marks INTEGER DEFAULT 0,
    accuracy REAL DEFAULT 0.0,
    time_taken_seconds INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'completed', -- 'in_progress', 'completed', 'abandoned'
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 6. TEST ANSWERS (Student responses per test session)
CREATE TABLE IF NOT EXISTS test_answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    selected_option VARCHAR(10),
    is_correct BOOLEAN DEFAULT 0,
    time_spent_seconds INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES test_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- 7. CODING SUBMISSIONS
CREATE TABLE IF NOT EXISTS coding_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    code TEXT NOT NULL,
    language VARCHAR(50) DEFAULT 'java',
    status VARCHAR(50) NOT NULL, -- 'ACCEPTED', 'WRONG_ANSWER', 'TIME_LIMIT_EXCEEDED', 'COMPILATION_ERROR', 'RUNTIME_ERROR'
    passed_test_cases INTEGER DEFAULT 0,
    total_test_cases INTEGER DEFAULT 0,
    execution_time_ms REAL DEFAULT 0.0,
    memory_used_kb REAL DEFAULT 0.0,
    error_message TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- 8. OVERALL RESULTS & PERFORMANCE METRICS
CREATE TABLE IF NOT EXISTS results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    category VARCHAR(50) NOT NULL,
    total_attempted INTEGER DEFAULT 0,
    total_correct INTEGER DEFAULT 0,
    average_accuracy REAL DEFAULT 0.0,
    weak_topics TEXT, -- JSON array of weak topics
    strong_topics TEXT, -- JSON array of strong topics
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 9. AI RECOMMENDATIONS
CREATE TABLE IF NOT EXISTS ai_recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    recommendation_type VARCHAR(50) NOT NULL, -- 'weak_topic', 'practice_question', 'learning_resource', 'roadmap'
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'high', -- 'high', 'medium', 'low'
    target_topic VARCHAR(100),
    resource_link VARCHAR(500),
    is_completed BOOLEAN DEFAULT 0,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 10. INDEXES FOR HIGH-PERFORMANCE QUERYING
CREATE INDEX IF NOT EXISTS idx_questions_cat_topic ON questions(category, topic);
CREATE INDEX IF NOT EXISTS idx_test_sessions_user ON test_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_user_q ON coding_submissions(user_id, question_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_user ON ai_recommendations(user_id);
