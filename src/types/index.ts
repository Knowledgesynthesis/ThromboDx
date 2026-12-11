// Shared app-state types. Content types live next to their data in src/data.

export type LearnerLevel = 'medical-student' | 'resident' | 'fellow' | 'attending';

export type LearningContext = 'exam-prep' | 'bedside' | 'research';

export interface LearnerProgress {
  userId: string;
  completedLessons: string[];
  completedCases: string[];
  /** Keys: `q:<questionId>` for lesson questions, `case:<caseId>:<step>` for case decisions. 1 = correct, 0 = wrong. */
  assessmentScores: Record<string, number>;
  masteredTopics: string[];
  lastActiveDate: Date;
  totalTimeMinutes: number;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  units: 'us' | 'si';
  reducedMotion: boolean;
  fontSize: 'small' | 'medium' | 'large';
  learnerLevel: LearnerLevel;
  learningContext: LearningContext;
}

export interface AnalyticsEvent {
  eventType: 'view' | 'interact' | 'submit' | 'complete' | 'hint-used';
  timestamp: Date;
  data: Record<string, unknown>;
}
