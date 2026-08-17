# Database Architecture & Entity Relationships

The Smart Placement Preparation System uses a relational database design with foreign key constraints, indexes, and cascades.

---

## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USERS ||--|| PROFILES : "has"
    USERS ||--o{ TEST_SESSIONS : "takes"
    USERS ||--o{ CODING_SUBMISSIONS : "submits"
    USERS ||--o{ RESULTS : "aggregates"
    USERS ||--o{ AI_RECOMMENDATIONS : "receives"
    
    TEST_SESSIONS ||--o{ TEST_ANSWERS : "contains"
    QUESTIONS ||--o{ TEST_ANSWERS : "answered_in"
    QUESTIONS ||--o{ TEST_CASES : "evaluated_by"
    QUESTIONS ||--o{ CODING_SUBMISSIONS : "solved_in"

    USERS {
        int id PK
        string email UK
        string username UK
        string hashed_password
        string full_name
        string role
        timestamp created_at
    }

    PROFILES {
        int id PK
        int user_id FK
        string college_name
        string degree
        string branch
        float cgpa
        text skills
        text programming_languages
        text target_companies
        int streak_count
        float readiness_score
    }

    QUESTIONS {
        int id PK
        string category
        string topic
        string title
        text description
        string difficulty
        int marks
        text option_a
        text option_b
        text option_c
        text option_d
        string correct_option
        text starter_code
        text solution_code
        text sample_answer
    }

    TEST_CASES {
        int id PK
        int question_id FK
        text input_data
        text expected_output
        boolean is_hidden
    }

    TEST_SESSIONS {
        int id PK
        int user_id FK
        string category
        int total_questions
        float score
        float accuracy
        int time_taken_seconds
        timestamp started_at
    }

    CODING_SUBMISSIONS {
        int id PK
        int user_id FK
        int question_id FK
        text code
        string status
        int passed_test_cases
        int total_test_cases
        float execution_time_ms
    }

    AI_RECOMMENDATIONS {
        int id PK
        int user_id FK
        string recommendation_type
        string title
        text description
        string priority
        string target_topic
        string resource_link
        boolean is_completed
    }
```
