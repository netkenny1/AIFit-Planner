export interface BodyAnalysisResult {
  perceivedStrengths: string[];
  perceivedWeaknesses: string[];
  suggestedFocusMuscles: string[];
  caveatsAndDisclaimers: string;
  confidence?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface GymEquipmentProfile {
  gymDisplayName: string;
  equipmentCategories: string[];
  commonMachines: string[];
  notes: string;
}

