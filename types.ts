export interface QuizOption {
  text: string;
  isCorrect: boolean;
}

export interface QuizItem {
  difficulty: '하' | '중' | '상';
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface Unit {
  id: string;
  chapter: string;
  emoji: string;
  title: string;
  expression: string;
  concept: string;
  supplement?: string;
  examples: string[];
  quiz: QuizItem[];
}
