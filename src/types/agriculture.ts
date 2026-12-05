export type Language = 'en' | 'hi';

export type CropImageType = 'leaf' | 'plant' | 'field';

export type ConfidenceLevel = 'high' | 'moderate' | 'low' | 'insufficient';

export type IssueCategory =
  | 'disease'
  | 'pest'
  | 'nutrient'
  | 'environmental'
  | 'healthy'
  | 'uncertain';

export interface PossibleCropIssue {
  name: string;
  category: IssueCategory;
  likelihoodNote: string;
  possibleCauses: string[];
}

export interface CropAnalysisReport {
  id: string;
  createdAt: string;
  cropName: string;
  imageType: CropImageType;
  imageTypeLabel: string;
  confidenceLevel: ConfidenceLevel;
  uncertaintyNote: string;
  healthObservations: string[];
  possibleIssues: PossibleCropIssue[];
  symptoms: string[];
  recommendedNextSteps: string[];
  expertConsultationWarning: string;
  previewImageUrl?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface OfflineFarmingTip {
  id: string;
  season: 'kharif' | 'rabi' | 'vegetables' | 'soil';
  cropTag: {
    en: string;
    hi: string;
  };
  title: {
    en: string;
    hi: string;
  };
  summary: {
    en: string;
    hi: string;
  };
  actionChecklist: {
    en: string[];
    hi: string[];
  };
}
