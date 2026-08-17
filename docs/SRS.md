# Software Requirements Specification (SRS)
## Smart Placement Preparation System

---

## 1. Introduction

### 1.1 Purpose
The Smart Placement Preparation System is an AI-driven, full-stack placement portal designed to provide undergraduate and postgraduate engineering students with a personalized, adaptive ecosystem for campus placement preparation.

### 1.2 Scope
The application encompasses:
- Online Java Coding Practice with sandboxed compiler and hidden test case validation.
- Quantitative Aptitude, Logical Reasoning, and Core CS Technical test engines.
- Virtual Mock Interview Simulator with speech evaluation and model responses.
- Machine Learning Recommendation & Skill Gap Analysis engine.
- Student profiling, streak tracking, and placement readiness indices.

### 1.3 Intended Audience
- Engineering & MCA students preparing for on-campus and off-campus placements.
- College Placement Cells, training coordinators, and recruiters.

---

## 2. Overall Description

### 2.1 User Personas
- **Student**: Registers, customizes target company goals, solves practice problems, takes timed tests, and reviews AI weakness diagnoses.
- **Placement Cell Administrator / Faculty**: Monitors overall readiness metrics and performance distributions across batches.

### 2.2 System Features
1. **User Authentication & Profiles**: Secure JWT authentication, password hashing with bcrypt, academic detail recording, and skill tagging.
2. **Java Coding Engine**: Sandboxed process runner executing user code against standard I/O test cases with time limit enforcement (2000ms).
3. **Practice Assessment Suites**: Timed quizzes across Quantitative Aptitude, Logical Reasoning, and Technical MCQs with instant feedback.
4. **Mock Interview Evaluation**: Audio recording simulation with AI structural analysis and model answer benchmarking.
5. **AI Recommendation Pipeline**: TF-IDF & Random Forest models generating weakness-specific learning roadmaps.

---

## 3. Non-Functional Requirements

- **Security**: JWT bearer tokens, bcrypt password hashing, input sanitization.
- **Performance**: Sub-100ms API latency for quiz evaluation; sub-2s execution limit for code sandbox.
- **Usability**: Responsive dark-mode glassmorphic interface accessible across mobile, tablet, and desktop viewports.
- **Reliability**: Graceful offline/fallback client mock mode if backend network is disconnected.
