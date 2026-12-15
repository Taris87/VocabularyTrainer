export interface User {
  name: string;
  createdAt?: string;
  progress: {
    level: string;
    score: number;
    wordsLearned: number;
    learningStreak: number;
    longestStreak: number;
    quizAccuracy?: number;
    lastActiveDate?: string;  // Datum der letzten Aktivität
  };
}

export interface Vocabulary {
  id: string;
  german: string;
  english: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  isCustom?: boolean;
  learned?: boolean;
  lastModified?: string;
  createdAt?: string;
}

export interface FlashCard {
  id: string;
  vocabulary: Vocabulary;
  lastReviewed?: Date;
  nextReview?: Date;
  repetitions: number;
  easeFactor: number;
}

export interface QuizQuestion {
  vocabulary: Vocabulary;
  options: string[];
  correctAnswer: string;
}