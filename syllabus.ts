export type ResourceType =
  | 'Lecture'
  | 'PDF'
  | 'Article'
  | 'Book'
  | 'Course'
  | 'Animation'
  | 'Video'
  | 'Official';

export interface SyllabusResource {
  id: string;
  label: string;
  type: ResourceType;
  url: string;
}

export interface SubtopicResourceGroup {
  id: string;
  title: string;
  resources: SyllabusResource[];
}

export interface TopicTodo {
  id: string;
  label: string;
  resources: SyllabusResource[];
  subtopics: SubtopicResourceGroup[];
}

export interface SyllabusUnit {
  id: string;
  title: string;
  deepStudyFocus: string;
  topics: TopicTodo[];
  resources: SyllabusResource[];
}

export interface PracticalItem {
  id: string;
  label: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  category: 'Core' | 'Non-Major' | 'Major Elective';
  textbooks: string[];
  units: SyllabusUnit[];
  practicalsTitle?: string;
  practicals: PracticalItem[];
}

export interface SemesterGroup {
  semester: number;
  label: string;
  focusSummary: string;
  courses: Course[];
}

export type MeTrackChoice = 'research_plus_electives' | 'me_project';

export type ConfidenceLevel = 'unstarted' | 'reviewing' | 'mastered';

export interface UnitNoteRecord {
  unitId: string;
  note: string;
  confidence: ConfidenceLevel;
  updatedAt?: string;
}

export interface UserProgressState {
  completedUnitIds: string[];
  completedPracticalIds: string[];
  selectedMePath: MeTrackChoice;
  updatedAt?: string;
}

export type FilterStatus = 'all' | 'remaining' | 'completed' | 'practicals';

export interface ProgressStats {
  completedUnits: number;
  totalUnits: number;
  completedPracticals: number;
  totalPracticals: number;
  completedItems: number;
  totalItems: number;
  percentage: number;
  earnedCredits: number;
  totalCredits: number;
}
