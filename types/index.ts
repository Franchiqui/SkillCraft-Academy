export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  avatarUrl?: string;
  experiencePoints: number;
  level: number;
  role: 'student' | 'mentor' | 'admin';
  skills: UserSkill[];
  achievements: Achievement[];
  learningStyle?: LearningStyle;
  accessibilitySettings: AccessibilitySettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSkill {
  skillId: string;
  skillName: string;
  proficiency: number;
  experience: number;
  level: number;
  unlocked: boolean;
  badges: Badge[];
  lastPracticed: Date;
}

export interface WorldRegion {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme: 'communication' | 'leadership' | 'technology' | 'creativity';
  colorScheme: string;
  unlocked: boolean;
  requiredLevel: number;
  levels: RegionLevel[];
  missions: Mission[];
}

export interface RegionLevel {
  id: string;
  regionId: string;
  level: number;
  title: string;
  description: string;
  requiredXP: number;
  rewards: Reward[];
  unlockables: string[];
}

export interface Mission {
  id: string;
  regionId: string;
  title: string;
  description: string;
  type: 'main' | 'side' | 'daily';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  estimatedDuration: number;
  requiredLevel: number;
  objectives: MissionObjective[];
  rewards: Reward[];
  status: 'locked' | 'available' | 'in_progress' | 'completed';
  progress: number;
}

export interface MissionObjective {
  id: string;
  description: string;
  type: 'miniGame' | 'simulator' | 'resource' | 'community';
  targetId: string;
  targetValue: number;
  completed: boolean;
}

export interface Reward {
  type: 'xp' | 'badge' | 'skill' | 'resource' | 'currency';
  value: number;
  itemId?: string;
  name: string;
}

export interface MiniGame {
  id: string;
  title: string;
  slug: string;
  description: string;
  skillId: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedTime: number;
  type: 'puzzle' | 'simulation' | 'quiz' | 'action';
  controls: GameControl[];
  adaptiveDifficulty: boolean;
  maxScore: number;
  completionCriteria: number;
  mobileOptimized: boolean;
  accessibilityOptions: GameAccessibility[];
}

export interface GameControl {
  type: 'keyboard' | 'mouse' | 'touch' | 'voice';
  description: string;
  primaryAction: string;
}

export interface GameAccessibility {
  feature: 'noTimers' | 'simplifiedControls' | 'colorBlind' | 'subtitles';
  enabled: boolean;
}

export interface Simulation {
  id: string;
  title: string;
  scenario: 'boardroom' | 'conference' | 'interview' | 'negotiation';
  description: string;
  characters: AICharacter[];
  environment: EnvironmentSettings;
  objectives: SimulationObjective[];
  feedbackCriteria: FeedbackCriteria[];
  maxDuration: number;
  replayable: boolean;
}

export interface AICharacter {
  id: string;
  name: string;
  role: string;
  personality: string[];
  dialogueOptions: DialogueOption[];
  reactions: CharacterReaction[];
  difficulty: number;
}

export interface DialogueOption {
  id: string;
  text: string;
  impact: {
    skill: string;
    value: number;
  }[];
  nextDialogueId?: string;
}

export interface CharacterReaction {
  trigger: 'success' | 'failure' | 'specificChoice';
  emotion: 'positive' | 'negative' | 'neutral';
  animation: string;
  dialogue: string;
}

export interface EnvironmentSettings {
  background: string;
  ambientSound?: string;
  interactiveElements: string[];
  lighting: string;
}

export interface SimulationObjective {
  id: string;
  description: string;
  skill: string;
  targetScore: number;
  weight: number;
}

export interface FeedbackCriteria {
  skill: string;
  description: string;
  maxScore: number;
  breakdown: FeedbackBreakdown[];
}

export interface FeedbackBreakdown {
  aspect: string;
  score: number;
  comments: string[];
}

export interface Mentor {
  id: string;
  name: string;
  avatarUrl: string;
  expertise: string[];
  bio: string;
  availability: MentorAvailability[];
  type: 'ai' | 'human';
  aiPersonality?: string[];
  rating: number;
  sessionCount: number;
}

export interface MentorAvailability {
  day: number;
  slots: TimeSlot[];
}

export interface TimeSlot {
  start: string;
  end: string;
  booked: boolean;
}

export interface MentorshipSession {
  id: string;
  userId: string;
  mentorId: string;
  scheduledFor: Date;
  duration: number;
  type: 'ai' | 'human';
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  agenda: string[];
  notes?: string;
  recordingUrl?: string;
  feedback?: SessionFeedback;
}

export interface SessionFeedback {
  mentorRating: number;
  skillImprovements: SkillImprovement[];
  recommendations: string[];
}

export interface SkillImprovement {
  skillId: string;
  before: number;
  after: number;
  notes: string;
}

export interface LearningResource {
  id: string;
  title: string;
  type: 'template' | 'guide' | 'framework' | 'project';
  skillId: string;
  description: string;
  fileUrl?: string;
  externalUrl?: string;
  toolIntegration?: ToolIntegration;
  estimatedTime: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
}

export interface ToolIntegration {
  tool: 'trello' | 'google_docs' | 'figma' | 'slack';
  connectionRequired: boolean;
  actions: string[];
}

export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  skillFocus: string[];
  memberCount: number;
  maxMembers: number;
  objectives: GroupObjective[];
  leaderboard: GroupLeaderboard;
  joinRequirements: {
    minLevel: number;
    requiredSkills: string[];
  };
}

export interface GroupObjective {
  id: string;
  description: string;
  type: 'challenge' | 'project' | 'study';
  deadline?: Date;
  progress: number;
  rewards: Reward[];
}

export interface GroupLeaderboard {
  period: 'weekly' | 'monthly' | 'allTime';
  entries: LeaderboardEntry[];
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatarUrl?: string;
  score: number;
  contributions: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  skillId: string;
  criteria: BadgeCriteria;
  metadata: BadgeMetadata;
  issuedAt: Date;
  issuer: 'system' | 'mentor' | 'community';
}

export interface BadgeCriteria {
  type: 'xpThreshold' | 'missionComplete' | 'skillMastery' | 'community';
  threshold: number;
  conditions: string[];
}

export interface BadgeMetadata {
  verification: string;
  evaluationDate: Date;
  score: number;
  evaluator?: string;
}

export interface SkillTree {
  id: string;
  name: string;
  description: string;
  rootSkill: string;
  nodes: SkillTreeNode[];
  connections: SkillTreeConnection[];
}

export interface SkillTreeNode {
  id: string;
  skillId: string;
  position: { x: number; y: number; z: number };
  prerequisites: string[];
  unlocks: string[];
  status: 'locked' | 'available' | 'unlocked';
}

export interface SkillTreeConnection {
  from: string;
  to: string;
  type: 'requires' | 'enhances' | 'prerequisite';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  soundEffect?: string;
  animation?: string;
}

export interface LearningStyle {
  visual: number;
  auditory: number;
  kinesthetic: number;
  reading: number;
}

export interface AccessibilitySettings {
  reducedMotion: boolean;
  highContrast: boolean;
  dyslexiaFont: boolean;
  noTimePressure: boolean;
  simplifiedUI: boolean;
  fontSize: 'small' | 'medium' | 'large';
  colorBlindMode: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
}

export interface GameSession {
  id: string;
  userId: string;
  gameId: string;
  startTime: Date;
  endTime?: Date;
  score: number;
  difficulty: number;
  performanceMetrics: PerformanceMetric[];
  replayData?: Record<string, unknown>;
}

export interface PerformanceMetric {
  metric: string;
  value: number;
  target: number;
  unit: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'achievement' | 'mission' | 'community' | 'mentor' | 'system';
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: Date;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type Theme = 'light' | 'dark' | 'system';

export interface AppSettings {
  theme: Theme;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  autoSave: boolean;
  language: string;
  quickPracticeMode: boolean;
}