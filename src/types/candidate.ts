export interface Candidate {
  name: string;
  score: number;
  ranking: "Excellent" | "Good" | "Weak";
  matchedSkills: string[];
  missingSkills: string[];
  insight: string;
}

export interface ApiResponse {
  totalCandidates: number;
  averageScore: number;
  categoryBreakdown: {
    Excellent: number;
    Good: number;
    Weak: number;
  };
  results: Candidate[];
}

export interface AnalysisSession {
  id: string;
  createdAt: string;
  jobDescription: string;
  results: Candidate[];
}
