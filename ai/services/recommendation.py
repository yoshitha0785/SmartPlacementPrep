"""
AI Recommendation Service
Generates targeted practice recommendations, weak-topic remediation, and tailored learning paths.
"""

import os
import pickle
from typing import List, Dict, Any


class RecommendationEngine:
    def __init__(self):
        self.model_path = os.path.join(os.path.dirname(__file__), "..", "models", "recommendation_model.pkl")
        self.model = None
        self._load_model()

    def _load_model(self):
        if os.path.exists(self.model_path):
            try:
                with open(self.model_path, "rb") as f:
                    self.model = pickle.load(f)
            except Exception as e:
                print(f"Warning: Failed to load recommendation model: {e}")
                self.model = None
        else:
            # Fallback or lazy load
            self.model = None

    def get_topic_recommendations(self, weak_topics: List[str], target_company: str = "Tier 1 Product", count: int = 5) -> List[Dict[str, Any]]:
        """
        Generates dynamic recommendation cards based on weak topics and target career goals.
        """
        recommendations = []
        
        resource_map = {
            "Time and Work": {
                "desc": "Master unit work rate equations and pipes & cisterns shortcuts.",
                "resource": "https://www.geeksforgeeks.org/time-and-work-formulae-and-concepts/",
                "priority": "high",
                "category": "aptitude"
            },
            "Profit and Loss": {
                "desc": "Practice marked price, discount ladders, and false weight problems.",
                "resource": "https://www.indiabix.com/aptitude/profit-and-loss/",
                "priority": "medium",
                "category": "aptitude"
            },
            "Probability": {
                "desc": "Revise conditional probability and Bayes theorem application.",
                "resource": "https://brilliant.org/wiki/probability-by-combinations/",
                "priority": "high",
                "category": "aptitude"
            },
            "Blood Relations": {
                "desc": "Draw family tree diagrams with gender notation (+/-).",
                "resource": "https://www.geeksforgeeks.org/blood-relation-reasoning/",
                "priority": "medium",
                "category": "reasoning"
            },
            "Syllogisms": {
                "desc": "Use 2-circle and 3-circle Euler Venn diagram techniques.",
                "resource": "https://www.indiabix.com/logical-reasoning/syllogism/",
                "priority": "high",
                "category": "reasoning"
            },
            "DBMS": {
                "desc": "Deep-dive into B+ Tree Indexing, Normalization (3NF/BCNF), and ACID.",
                "resource": "https://www.geeksforgeeks.org/dbms/",
                "priority": "high",
                "category": "technical"
            },
            "Operating Systems": {
                "desc": "Revise Deadlock Coffman conditions and Virtual Memory Paging.",
                "resource": "https://www.geeksforgeeks.org/operating-systems/",
                "priority": "high",
                "category": "technical"
            },
            "Arrays": {
                "desc": "Practice Two Pointer and Sliding Window techniques in Java.",
                "resource": "https://leetcode.com/tag/array/",
                "priority": "high",
                "category": "coding"
            },
            "Strings": {
                "desc": "Practice string hashing, palindrome checks, and two-pointer substring parsing.",
                "resource": "https://leetcode.com/tag/string/",
                "priority": "medium",
                "category": "coding"
            },
            "Dynamic Programming": {
                "desc": "Practice 0/1 Knapsack, Longest Common Subsequence, and Tabulation.",
                "resource": "https://takeuforward.org/dynamic-programming/strivers-dp-series/",
                "priority": "high",
                "category": "coding"
            }
        }

        # If user has identified weak topics, prioritize them
        seen_topics = set()
        for topic in weak_topics:
            if topic in resource_map and topic not in seen_topics:
                meta = resource_map[topic]
                recommendations.append({
                    "title": f"Revise & Practice: {topic}",
                    "description": meta["desc"],
                    "priority": meta["priority"],
                    "target_topic": topic,
                    "category": meta["category"],
                    "resource_link": meta["resource"],
                    "is_completed": False
                })
                seen_topics.add(topic)
                if len(recommendations) >= count:
                    break

        # If not enough, fill with essential placement foundational topics
        default_topics = ["Arrays", "Time and Work", "DBMS", "Operating Systems", "Syllogisms"]
        for topic in default_topics:
            if len(recommendations) >= count:
                break
            if topic not in seen_topics and topic in resource_map:
                meta = resource_map[topic]
                recommendations.append({
                    "title": f"Recommended Foundation: {topic}",
                    "description": meta["desc"],
                    "priority": "medium",
                    "target_topic": topic,
                    "category": meta["category"],
                    "resource_link": meta["resource"],
                    "is_completed": False
                })
                seen_topics.add(topic)

        return recommendations


# Singleton instance
recommendation_engine = RecommendationEngine()
