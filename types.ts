export interface SolutionStep {
  step_number: number;
  explanation: string;
}

export interface TutorResponse {
  subject: string;
  steps: SolutionStep[];
  final_answer: string;
}

export interface HistoryEntry {
  id: string;
  question: string;
  response: TutorResponse;
}
