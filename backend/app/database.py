import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from .config import settings

# If running SQLite, enable check_same_thread=False
connect_args = {"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    echo=False
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db():
    """Initializes tables and seeds initial data from database/seed.sql if available."""
    from .models import user, profile, question, submission, test, result
    Base.metadata.create_all(bind=engine)

    # Check if questions exist, if not seed from database/seed.sql
    from .models.question import Question
    db = SessionLocal()
    try:
        q_count = db.query(Question).count()
        if q_count == 0:
            seed_file_path = os.path.join(os.path.dirname(__file__), "..", "..", "database", "seed.sql")
            if os.path.exists(seed_file_path):
                with open(seed_file_path, "r", encoding="utf-8") as f:
                    seed_sql = f.read()
                # Execute statements
                statements = [stmt.strip() for stmt in seed_sql.split(";") if stmt.strip()]
                from sqlalchemy import text
                with engine.connect() as conn:
                    for stmt in statements:
                        try:
                            conn.execute(text(stmt))
                        except Exception as ex:
                            # Ignore duplicate or non-fatal syntax diffs
                            pass
                    conn.commit()
    finally:
        db.close()
