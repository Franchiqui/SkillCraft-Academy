export const APP_NAME = 'BackupFlow';
export const APP_SLOGAN = 'Backups seguros y en tiempo real para tu PocketBase';

export const API_ENDPOINTS = {
  BACKUP: '/backup',
  BACKUP_STREAM: '/backup-stream',
  CONFIG: '/config',
  HEALTH: '/health',
} as const;

export const DEFAULT_API_URL = 'http://127.0.0.1:8000/backup';
export const DEFAULT_APP_NAME = 'zeus-basedatos';

export const BACKUP_STATUS = {
  INACTIVE: 'inactive',
  CONNECTING: 'connecting',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  ERROR: 'error',
  CANCELLED: 'cancelled',
} as const;

export type BackupStatus = typeof BACKUP_STATUS[keyof typeof BACKUP_STATUS];

export const LOG_LEVELS = {
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
  SUCCESS: 'success',
} as const;

export type LogLevel = typeof LOG_LEVELS[keyof typeof LOG_LEVELS];

export const LOG_COLORS: Record<LogLevel, string> = {
  [LOG_LEVELS.INFO]: 'text-cyan-300',
  [LOG_LEVELS.WARNING]: 'text-yellow-300',
  [LOG_LEVELS.ERROR]: 'text-red-400',
  [LOG_LEVELS.SUCCESS]: 'text-emerald-400',
};

export const STATUS_COLORS: Record<BackupStatus, string> = {
  [BACKUP_STATUS.INACTIVE]: 'bg-gray-500',
  [BACKUP_STATUS.CONNECTING]: 'bg-blue-500',
  [BACKUP_STATUS.IN_PROGRESS]: 'bg-cyan-500',
  [BACKUP_STATUS.COMPLETED]: 'bg-emerald-500',
  [BACKUP_STATUS.ERROR]: 'bg-red-500',
  [BACKUP_STATUS.CANCELLED]: 'bg-rose-500',
};

export const STATUS_LABELS: Record<BackupStatus, string> = {
  [BACKUP_STATUS.INACTIVE]: 'Inactivo',
  [BACKUP_STATUS.CONNECTING]: 'Conectando',
  [BACKUP_STATUS.IN_PROGRESS]: 'En Progreso',
  [BACKUP_STATUS.COMPLETED]: 'Completado',
  [BACKUP_STATUS.ERROR]: 'Error',
  [BACKUP_STATUS.CANCELLED]: 'Cancelado',
};

export const BACKUP_PHASES = {
  INITIALIZING: 'Inicializando...',
  COPYING_FILES: 'Copiando archivos...',
  COMPRESSING_DATA: 'Comprimiendo datos...',
  UPLOADING_STORAGE: 'Subiendo a almacenamiento...',
  FINALIZING: 'Finalizando...',
} as const;

export type BackupPhase = typeof BACKUP_PHASES[keyof typeof BACKUP_PHASES];

export const STORAGE_KEYS = {
  CONFIG: 'backupflow_config',
  HISTORY: 'backupflow_history',
} as const;

export const MAX_HISTORY_ITEMS = 50;
export const LOG_BUFFER_SIZE = 1000;

export const COLOR_PALETTE = {
  NIGHT_BLUE: '#0f172a',
  DEEP_PURPLE: '#1e1b4b',
  CYAN: '#22d3ee',
  EMERALD: '#10b981',
  ROSE: '#f43f5e',
} as const;

export const GRADIENTS = {
  PRIMARY: `linear-gradient(135deg, ${COLOR_PALETTE.NIGHT_BLUE} 0%, ${COLOR_PALETTE.DEEP_PURPLE} 100%)`,
  SUCCESS: `linear-gradient(135deg, ${COLOR_PALETTE.EMERALD} 0%, ${COLOR_PALETTE.CYAN} 100%)`,
  WARNING: `linear-gradient(135deg, ${COLOR_PALETTE.ROSE} 0%, #f97316 100%)`,
} as const;

export const ANIMATION_DURATIONS = {
  FAST: '150ms',
  NORMAL: '300ms',
  SLOW: '500ms',
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
} as const;

export const VALIDATION_SCHEMAS = {
  URL_REGEX: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
} as const;

export interface BackupConfig {
  apiUrl: string;
  appName: string;
  destinationPath: string;
}

export interface BackupHistoryItem {
  id: string;
  timestamp: Date;
  appName: string;
  status: BackupStatus;
  size?: number;
  duration?: number;
  logs?: string[];
}

export interface SystemStatus {
  apiConnected: boolean;
  diskUsage: {
    used: number;
    total: number;
    percentage: number;
  };
  lastChecked: Date | null;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: LogLevel;
  message: string;
}

export interface BackupProgress {
  percentage: number;
  phase: BackupPhase;
}