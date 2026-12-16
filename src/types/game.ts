export type AvatarId =
  | 'player_female'
  | 'player_male'
  | 'friend_female'
  | 'friend_male'
  | 'teacher'
  | 'mother'
  | 'family_uncle'
  | 'stranger'
  | 'staff'
  | 'anonymous'
  | 'thought';

export type CharacterSpriteId =
  | 'minhanh_sad'
  | 'minhanh_firm'
  | 'minhanh_relieved'
  | 'havy_worried'
  | 'havy_determined'
  | 'havy_relieved'
  | 'lan_uncomfortable'
  | 'lan_scared'
  | 'lan_relieved'
  | 'dat_calm'
  | 'dat_protective'
  | 'dat_relieved'
  | 'teacher_kind'
  | 'mother_warm'
  | 'staff_helpful'
  | 'peer_boy_smug'
  | 'peer_girl_teasing'
  | 'uncle_joking'
  | 'stranger_creepy'
  | 'anon_shadow'
  | 'stranger_phone'
  | 'driver_suspicious'
  | 'repairman_stranger';

export type ChoiceLetter = 'A' | 'B' | 'C' | 'D';

export type RiskLevel = 'safe' | 'partial' | 'risky' | 'danger';

export type ScenarioCategory =
  | 'body_shaming'
  | 'school_harassment'
  | 'street_harassment'
  | 'public_privacy'
  | 'cyber_bullying'
  | 'blackmail'
  | 'family_boundary'
  | 'confined_space'
  | 'rideshare_safety'
  | 'home_security';

export interface SceneHotspot {
  id: string;
  label: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  observation: string;
  innerThought: string;
  isClue?: boolean;
}

export interface DialogueLine {
  speaker: string;
  role: 'player' | 'npc' | 'thought' | 'narrator' | 'ally';
  avatarId: AvatarId;
  sprite?: CharacterSpriteId;
  emotionLabel?: string;
  stageSide?: 'left' | 'center' | 'right';
  sceneImage?: string;
  text: string;
}

export interface ChoiceOption {
  id: ChoiceLetter;
  text: string;
  points: number;
  outcome: string;
  isOptimal: boolean;
  riskLevel: RiskLevel;
}

export interface KnowledgeCard {
  heading: string;
  message: string;
  keyTips: string[];
  sdgTag: string;
}

export interface Scenario {
  id: string;
  number: number;
  day: number;
  title: string;
  category: ScenarioCategory;
  locationLabel: string;
  sceneImage: string;
  dialogueScene?: string;
  resolutionScene?: string;
  introSprite?: CharacterSpriteId;
  hotspots: SceneHotspot[];
  introNarration: string;
  dialogueLines: DialogueLine[];
  choices: ChoiceOption[];
  resolutionIntro: string;
  resolutionDialogue: DialogueLine[];
  knowledgeCard: KnowledgeCard;
}

export interface DayChapter {
  day: number;
  title: string;
  shortTitle: string;
  personaName: string;
  personaRole: string;
  personaSprite?: CharacterSpriteId;
  wakeupBrief: string;
  sceneImage: string;
  scenarioIds: string[];
}

export interface RankTier {
  id: 'expert' | 'safe' | 'learning' | 'needs_knowledge';
  title: string;
  minScore: number;
  maxScore: number;
  summary: string;
  badgeColor: string;
}

export type ScenarioPhase =
  | 'day_intro'
  | 'explore'
  | 'dialogue'
  | 'choice'
  | 'feedback'
  | 'resolution';

export interface SavedProgress {
  firstAttemptPoints: Record<string, number>;
  firstAttemptChoices: Record<string, ChoiceLetter>;
  unlockedKnowledgeIds: string[];
  completedScenarioIds: string[];
  currentScenarioIndex: number;
  soundEnabled: boolean;
}
