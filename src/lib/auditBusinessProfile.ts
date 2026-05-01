import { BusinessProfile, AuditResult } from "@/types";

// This grades a local business profile like a brutally honest consultant.
export function auditBusinessProfile(profile: BusinessProfile): AuditResult {
  const problems: string[] = [];
  const fixes: string[] = [];
  let score = 100;

  if (!profile.description || profile.description.length < 120) {
    score -= 20;
    problems.push("Business description is weak or missing.");
    fixes.push("Add a keyword-rich description explaining services, location, and why customers should choose you.");
  }

  if (!profile.website) {
    score -= 15;
    problems.push("No website listed.");
    fixes.push("Add a simple landing page so customers can verify the business and contact you.");
  }

  if (profile.services.length < 3) {
    score -= 20;
    problems.push("Not enough services listed.");
    fixes.push("Add every major service customers might search for.");
  }

  if (profile.reviewCount < 10) {
    score -= 20;
    problems.push("Low review count.");
    fixes.push("Start sending review request links after every completed job.");
  }

  if (profile.averageRating < 4.3) {
    score -= 25;
    problems.push("Rating is hurting trust.");
    fixes.push("Reply to negative reviews professionally and collect fresh positive reviews.");
  }

  return {
    score: Math.max(score, 0),
    problems,
    fixes,
  };
}
