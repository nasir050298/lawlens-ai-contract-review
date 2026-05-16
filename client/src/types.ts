export type User = { email: string; name: string; role: string; token: string };

export type ReviewResult = {
  id: string;
  fileName: string;
  contractType: string;
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  summary: string;
  clauses: { name: string; status: 'Found' | 'Missing' | 'Needs Review'; confidence: number; note: string }[];
  obligations: { party: string; obligation: string; due: string; priority: string }[];
};
