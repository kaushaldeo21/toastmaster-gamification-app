/**
 * Members and roles derived from Toastmasters_Gamification_Tracker.xlsx.
 * Provides a single source of truth for the Toastmasters experience.
 */
export type ToastmasterMember = {
  id: string;
  name: string;
};

export type ToastmasterRole = {
  id: string;
  label: string;
  points: number;
  description?: string;
  hidden?: boolean;
};

export const members: readonly ToastmasterMember[] = [
  { id: "kaushal-deo", name: "Kaushal Deo" },
  { id: "sunita-patnaik", name: "Sunita Patnaik" },
  { id: "gaurav-ajmera", name: "Gaurav Ajmera" },
  { id: "alina-ahmad", name: "Alina Ahmad" },
  { id: "pk-vineeth", name: "PK Vineeth" },
  { id: "pratibha", name: "Pratibha" },
  { id: "rakesh-kumar", name: "Rakesh Kumar" },
  { id: "ankur-dangra", name: "Ankur Dangra" },
  { id: "anima-mishra", name: "Anima Mishra" },
  { id: "karthik-ravi", name: "Karthik Ravi" }
];

export const roles: readonly ToastmasterRole[] = [
  { id: "toastmaster-of-the-day", label: "Toastmaster of the Day", points: 120 },
  { id: "speaker", label: "Speaker", points: 100, hidden: true },
  { id: "general-evaluator", label: "General Evaluator", points: 90 },
  { id: "table-topics-master", label: "Table Topics Master", points: 80 },
  { id: "speech-evaluator", label: "Speech Evaluator", points: 70, hidden: true },
  { id: "timer", label: "Timer", points: 50 },
  { id: "grammarian", label: "Grammarian", points: 60 },
  { id: "ah-counter", label: "Ah-Counter", points: 50 },
  { id: "joke-master", label: "Joke Master", points: 40, hidden: true },
  { id: "quiz-master", label: "Quiz Master", points: 40, hidden: true },
  { id: "photographer", label: "Photographer", points: 30, hidden: true },
  { id: "saa", label: "SAA", points: 30 }
];
