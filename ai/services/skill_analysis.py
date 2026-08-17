"""
AI Skill Gap Analysis Service
Evaluates student category proficiencies against industry benchmarks for Product & Service placements.
"""

from typing import Dict, Any, List


class SkillAnalysisService:
    def __init__(self):
        # Benchmarks for placement tiers
        self.benchmarks = {
            "Tier_1_Product": {
                "aptitude": 80.0,
                "reasoning": 80.0,
                "technical": 85.0,
                "coding": 88.0,
                "interview": 85.0
            },
            "Tier_2_Service": {
                "aptitude": 70.0,
                "reasoning": 70.0,
                "technical": 65.0,
                "coding": 60.0,
                "interview": 70.0
            }
        }

    def analyze_skill_gaps(self, category_scores: Dict[str, float], target_tier: str = "Tier_1_Product") -> Dict[str, Any]:
        """
        Analyzes the delta between student scores and target company tier benchmarks.
        """
        tier_benchmark = self.benchmarks.get(target_tier, self.benchmarks["Tier_1_Product"])
        analysis_result = {
            "target_tier": target_tier,
            "overall_status": "Ready",
            "skills": {},
            "weak_categories": [],
            "strong_categories": []
        }

        total_gap = 0.0
        categories_count = 0

        for category, target_val in tier_benchmark.items():
            current_score = float(category_scores.get(category, 0.0))
            gap = target_val - current_score
            categories_count += 1
            total_gap += gap

            status = "Mastered" if gap <= 0 else ("Minor Gap" if gap <= 15 else "Critical Gap")
            
            analysis_result["skills"][category] = {
                "current_score": round(current_score, 1),
                "target_score": target_val,
                "gap": round(gap, 1),
                "status": status
            }

            if gap > 10:
                analysis_result["weak_categories"].append(category)
            else:
                analysis_result["strong_categories"].append(category)

        avg_gap = total_gap / max(1, categories_count)
        if avg_gap <= 0:
            analysis_result["overall_status"] = "Highly Placement Ready"
        elif avg_gap <= 12:
            analysis_result["overall_status"] = "Moderately Prepared"
        else:
            analysis_result["overall_status"] = "Needs Systematic Focus"

        return analysis_result


skill_analysis_service = SkillAnalysisService()
