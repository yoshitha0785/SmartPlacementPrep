# REST API Reference Manual

Base URL: `http://localhost:8000/api/v1`

---

## 1. Authentication Endpoints

### `POST /auth/register`
Creates a new student user account and initializes default profile.
- **Request Body**:
  ```json
  {
    "email": "student@college.edu",
    "username": "alex2026",
    "full_name": "Alex Morgan",
    "password": "password123"
  }
  ```
- **Response**: `201 Created` with User object.

### `POST /auth/login`
Authenticates credentials and returns JWT bearer token.
- **Request Body**:
  ```json
  {
    "username_or_email": "demostudent",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "access_token": "eyJhbGciOi...",
    "token_type": "bearer",
    "user": { "id": 1, "username": "demostudent", "full_name": "Alex Morgan" }
  }
  ```

---

## 2. Profile Endpoints

### `GET /profile`
Returns current authenticated user profile.
- **Headers**: `Authorization: Bearer <token>`

### `PUT /profile`
Updates profile details (CGPA, skills, languages, target companies).

---

## 3. Practice & Coding Endpoints

### `GET /coding/problems`
Fetches list of Java coding problems with starter code and public test cases.

### `POST /coding/run`
Executes code against sample test cases without recording submission score.

### `POST /coding/submit`
Submits solution for grading against hidden test cases.
- **Request Body**:
  ```json
  {
    "question_id": 16,
    "code": "import java.util.*;\n...",
    "language": "java"
  }
  ```

---

## 4. Assessment Suites

- `GET /aptitude/questions` & `POST /aptitude/submit`
- `GET /reasoning/questions` & `POST /reasoning/submit`
- `GET /technical/questions` & `POST /technical/submit`
- `GET /interview/questions` & `POST /interview/evaluate`

---

## 5. Analytics & AI Insights

- `GET /results/dashboard`: Overview with readiness index, streak, and recent sessions.
- `GET /results/categories`: Historical topic accuracy breakdown.
- `GET /recommendations`: AI-generated personalized weakness remediation roadmaps.
- `GET /recommendations/skill-gap`: Delta analysis against Tier-1 company benchmarks.
