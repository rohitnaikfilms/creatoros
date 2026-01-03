
export enum View {
  ONBOARDING = 'onboarding',
  DASHBOARD = 'dashboard',
  STRATEGY = 'strategy',
  PLANNER = 'planner',
  GEAR = 'gear',
  STUDIO = 'studio',
  ANALYTICS = 'analytics'
}

export interface CreatorProfile {
  type: string;
  platforms: string[];
  goals: string[];
  visualStyle: string;
}

export interface ReelConcept {
  id: string;
  title: string;
  hook: string;
  emotion: string;
  cta: string;
  shotTypes: string[];
}

export interface Idea {
  id: string;
  text: string;
  status: 'draft' | 'planned' | 'done' | 'published';
  concepts?: ReelConcept[];
  selectedConceptId?: string;
  shootDate?: string;
  talentLinks?: string[];
  audioLinks?: string[];
  inspirationLinks?: string[];
  visualInspirationUrls?: string[];
  additionalShots?: string[];
}

export interface GearItem {
  id: string;
  name: string;
  category: 'body' | 'lens' | 'audio' | 'accessory';
  packed: boolean;
  associatedShotTypes: string[]; // e.g. ["POV", "Cinematic", "Action"]
}

export interface Shot {
  id: string;
  time: string;
  location: string;
  description: string;
  done: boolean;
  shotType: string;
}
