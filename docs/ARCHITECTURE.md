# System Architecture Specification

---

## 1. High-Level Architectural Flow

```mermaid
flowchart TB
    subgraph Client Layer
        WebUI[Responsive Glassmorphic UI\nHTML5 / Modern CSS / Vanilla JS]
        Charts[Chart.js Visualization\nRadar Mastery & Historical Accuracy]
        IDE[Code Editor & Audio Interview Recorder]
    end

    subgraph API Gateway & Backend
        FastAPI[FastAPI Server Engine\nAsync Event Loop]
        AuthGuard[JWT Bearer & Role Guards]
        Routers[Domain Routers:\nAuth, Profile, Coding, Quizzes, AI]
    end

    subgraph Execution & Intelligence
        JavaEngine[Java Sandboxed Compiler & Runner\nProcessBuilder with 2.0s timeout]
        AIEngine[AI Pipeline\nScikit-Learn, TF-IDF, Random Forest]
    end

    subgraph Data Tier
        DB[(Relational DB\nSQLite / PostgreSQL)]
        Models[(Pickle Model Store\nrecommendation_model.pkl\nperformance_model.pkl)]
    end

    WebUI -->|REST JSON + JWT| FastAPI
    FastAPI --> AuthGuard
    AuthGuard --> Routers
    Routers --> DB
    Routers -->|Submissions| JavaEngine
    Routers -->|Weakness Diagnosis| AIEngine
    AIEngine --> Models
```

---

## 2. Component Design

### 2.1 Frontend Presentation Layer
- Built with HTML5 semantic components and modern Vanilla CSS (custom variables, glassmorphism, responsive grid system).
- JavaScript client uses an abstraction layer (`ApiClient`) supporting both live REST connection and client-side fallback.

### 2.2 Backend Application Layer
- Built using FastAPI with dependency injection for DB transactions and user authentication.
- Password hashing utilizing Passlib with bcrypt.
- Pydantic v2 schemas for strict request/response data validation.

### 2.3 Java Coding Engine
- Compiles source code with `javac` and executes in an isolated subprocess with strict memory limits and time budgets.

### 2.4 AI Recommendation & Analytics Pipeline
- TF-IDF content filtering identifies topic dependencies.
- Random Forest model predicts placement probability scores and company tier readiness.
