import pytest
from ai.services.recommendation import recommendation_engine
from ai.services.skill_analysis import skill_analysis_service
from ai.services.performance_analysis import performance_analysis_service


def test_recommendation_engine_weak_topics():
    recs = recommendation_engine.get_topic_recommendations(["Time and Work", "DBMS"], count=3)
    assert len(recs) > 0
    assert any("Time and Work" in r["title"] for r in recs)


def test_skill_gap_analysis():
    scores = {"aptitude": 70.0, "reasoning": 85.0, "technical": 60.0, "coding": 90.0, "interview": 80.0}
    res = skill_analysis_service.analyze_skill_gaps(scores, "Tier_1_Product")
    assert "skills" in res
    assert "aptitude" in res["skills"]
    assert res["skills"]["coding"]["status"] == "Mastered"


def test_performance_readiness_calculation():
    scores = {"aptitude": 80.0, "reasoning": 80.0, "technical": 80.0, "coding": 85.0, "interview": 85.0}
    res = performance_analysis_service.calculate_readiness(8.5, scores)
    assert res["readiness_score"] >= 75.0
    assert res["predicted_tier"] in ["Tier_1_Product", "Tier_2_Service"]
