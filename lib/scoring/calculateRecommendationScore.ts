import type { UserProfile } from '@/types/userProfile';
import type { ScoreBreakdown, RecommendationVerdict } from '@/types/recommendation';

interface RecommendationResult {
  verdict: RecommendationVerdict;
  overallScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  goalAlignment: 'high' | 'medium' | 'low';
}

export function calculateRecommendationScore(
  riskScore: ScoreBreakdown,
  goalFitScore: ScoreBreakdown,
  marketNoiseScore: ScoreBreakdown,
  profile: UserProfile
): RecommendationResult {
  const risk = riskScore.score;
  const goalFit = goalFitScore.score;
  const noise = marketNoiseScore.score;

  const riskLevel: 'low' | 'medium' | 'high' =
    risk < 35 ? 'low' : risk < 65 ? 'medium' : 'high';

  const goalAlignment: 'high' | 'medium' | 'low' =
    goalFit >= 65 ? 'high' : goalFit >= 40 ? 'medium' : 'low';

  const overallScore = Math.round(goalFit * 0.50 + (100 - risk) * 0.35 + (100 - noise) * 0.15);

  let verdict: RecommendationVerdict;

  if (goalFit < 30) {
    verdict = 'not_suitable';
  } else if (risk > 75 && profile.riskTolerance === 'low') {
    verdict = 'not_suitable';
  } else if (noise > 70 && goalFit < 60) {
    verdict = 'minor_position_only';
  } else if (risk > 70 && goalFit < 50) {
    verdict = 'not_suitable';
  } else if (goalFit >= 65 && risk < 40) {
    verdict = 'suitable';
  } else if (goalFit >= 65 && risk < 65) {
    verdict = 'suitable_with_caution';
  } else if (goalFit >= 50 && noise > 65) {
    verdict = 'minor_position_only';
  } else if (goalFit >= 40 && risk <= 65) {
    verdict = 'suitable_with_caution';
  } else if (goalFit >= 30 && risk > 65) {
    verdict = 'requires_more_analysis';
  } else {
    verdict = 'requires_more_analysis';
  }

  if (profile.objective === 'emergency_fund' && riskLevel !== 'low') {
    verdict = 'not_suitable';
  }

  return { verdict, overallScore, riskLevel, goalAlignment };
}
