# Smart Placement Preparation System 🚀

An AI-powered, full-stack placement preparation portal tailored for engineering and computer science students. The platform delivers real-time Java coding evaluation, interactive aptitude/reasoning/technical practice tests, mock interview assessments, and machine-learning-driven weakness diagnosis with personalized recommendations.

---

## 🌟 Key Features

1. **AI-Driven Personalization & Weakness Diagnosis**:
   - Analyzes test submissions across quantitative, logical, technical, and coding categories.
   - Evaluates performance against target company benchmarks (Tier 1 Product, Tier 2, Service).
   - Generates customized study roadmaps and recommended practice topics.

2. **Java Online Coding Execution Engine**:
   - Sandboxed execution of Java programs against both visible and hidden test cases.
   - Real-time compilation error diagnostics, execution time (ms), and memory tracking.

3. **Multi-Domain Practice Suites**:
   - **Quantitative Aptitude**: Time & Work, Profit & Loss, Percentages, Probability, etc.
   - **Logical Reasoning**: Syllogisms, Blood Relations, Coding-Decoding, Seating Arrangements.
   - **Technical MCQ Tests**: Operating Systems, Database Management Systems, Computer Networks, OOP, System Design.
   - **Interview Prep Simulator**: Technical and HR behavioral interview practice with AI response guidelines.

4. **Analytics & Performance Dashboard**:
   - Placement Readiness Index (% score).
   - Category-wise radar breakdown, streak tracker, test history, and accuracy metrics.

5. **Modern Glassmorphic UI**:
   - Polished responsive dark mode theme with modern typography, smooth animations, and interactive charts via Chart.js.

---

## 🏗️ Project Structure

```
SMART-PLACEMENT-PREPARATION-SYSTEM/
├── frontend/             # HTML5, CSS3, and Vanilla JavaScript UI
│   ├── public/           # Application views (index, login, dashboard, coding, etc.)
│   ├── css/              # Glassmorphic style sheets and responsive design
│   └── js/               # API clients, auth controllers, and page scripts
├── backend/              # FastAPI Python backend
│   ├── app/              # Main app, routes, models, schemas, services, and utils
│   ├── requirements.txt  # Python dependencies
│   └── .env              # Environment configurations
├── ai/                   # AI/ML engine for recommendation and analytics
│   ├── data/             # Training datasets (questions, skills, performance)
│   ├── models/           # Pre-trained .pkl models
│   ├── training/         # Model training scripts
│   ├── services/         # Inference and recommendation services
│   └── utils/            # Preprocessing utilities
├── coding-engine/        # Standalone Java compiler and test runner
│   ├── src/              # Compiler, executor, testcase runner, and models
│   └── pom.xml           # Maven build configuration
├── database/             # Relational SQL schemas and mock placement dataset
├── docs/                 # SRS, API documentation, DB schema, and architecture
└── tests/                # Unit and integration test suites
```

---

## ⚡ Quick Start

### 1. Prerequisites
- **Python 3.10+**
- **Java JDK 17+** (for Java coding engine)
- **Node.js / Live Server** (optional for frontend static serving)

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Backend API docs will be available at: `http://localhost:8000/docs`

### 3. AI Model Training (Optional - pre-trained models included)
```bash
cd ai/training
python train_recommendation.py
python train_performance.py
```

### 4. Running the Frontend
Open `frontend/public/index.html` in your browser directly or serve it via any static server:
```bash
cd frontend/public
python -m http.server 3000
```
Visit `http://localhost:3000` in your web browser.

### 5. Running with Docker Compose
```bash
docker-compose up --build
```

---

## 🧪 Running Tests
```bash
# Run backend and AI tests
pytest tests/
```

---

## 📄 Documentation
- [Software Requirements Specification (SRS)](docs/SRS.md)
- [REST API Reference](docs/API.md)
- [Database Schema & ER Model](docs/DATABASE.md)
- [System Architecture](docs/ARCHITECTURE.md)
