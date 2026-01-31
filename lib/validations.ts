import { z } from 'zod';

export const connectionConfigSchema = z.object({
  apiUrl: z.string()
    .url('URL inválida')
    .refine(url => {
      try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    }, 'URL debe ser válida')
    .default('http://127.0.0.1:8000/backup'),
  
  appName: z.string()
    .min(1, 'El nombre de la aplicación es requerido')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .regex(/^[a-zA-Z0-9\-_]+$/, 'Solo letras, números, guiones y guiones bajos')
    .default('zeus-basedatos'),
  
  destinationPath: z.string()
    .min(1, 'La ruta de almacenamiento es requerida')
    .refine(path => {
      if (typeof window === 'undefined') return true;
      return path.length > 0;
    }, 'Ruta inválida'),
});

export const backupStatusSchema = z.enum([
  'inactive',
  'connecting',
  'in_progress',
  'completed',
  'error',
  'cancelled'
]);

export const logLevelSchema = z.enum([
  'info',
  'warning',
  'error',
  'success'
]);

export const backupHistorySchema = z.object({
  id: z.string().uuid(),
  timestamp: z.date(),
  appName: z.string(),
  status: backupStatusSchema,
  size: z.number().positive().optional(),
  duration: z.number().positive().optional(),
  logs: z.array(z.string()).default([]),
});

export const systemStatusSchema = z.object({
  apiConnected: z.boolean().default(false),
  diskUsage: z.object({
    used: z.number().min(0),
    total: z.number().min(0),
    percentage: z.number().min(0).max(100),
  }).optional(),
  lastChecked: z.date().optional(),
});

export const backupProgressSchema = z.object({
  percentage: z.number().min(0).max(100),
  currentPhase: z.string(),
  estimatedTimeRemaining: z.number().optional(),
});

export const apiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  data: z.any().optional(),
  error: z.string().optional(),
});

export type ConnectionConfig = z.infer<typeof connectionConfigSchema>;
export type BackupStatus = z.infer<typeof backupStatusSchema>;
export type LogLevel = z.infer<typeof logLevelSchema>;
export type BackupHistory = z.infer<typeof backupHistorySchema>;
export type SystemStatus = z.infer<typeof systemStatusSchema>;
export type BackupProgress = z.infer<typeof backupProgressSchema>;
export type ApiResponse = z.infer<typeof apiResponseSchema>;

export const validateApiUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const validateAppName = (name: string): boolean => {
  return /^[a-zA-Z0-9\-_]+$/.test(name) && name.length <= 100;
};

export const validatePath = (path: string): boolean => {
  if (typeof window === 'undefined') return true;
  
  if (path.includes('..')) return false;
  
  const invalidChars = /[<>:"|?*]/;
  if (invalidChars.test(path)) return false;
  
  return path.length > 0;
};

export const getLogLevelColor = (level: LogLevel): string => {
  const colors = {
    info: 'text-cyan-300',
    warning: 'text-yellow-300',
    error: 'text-red-400',
    success: 'text-emerald-400',
  };
  return colors[level];
};

export const getStatusColor = (status: BackupStatus): string => {
  const colors = {
    inactive: 'text-gray-400',
    connecting: 'text-blue-400',
    in_progress: 'text-cyan-400',
    completed: 'text-emerald-400',
    error: 'text-red-400',
    cancelled: 'text-orange-400',
  };
  return colors[status];
};

export const getStatusLabel = (status: BackupStatus): string => {
  const labels = {
    inactive: 'Inactivo',
    connecting: 'Conectando',
    in_progress: 'En Progreso',
    completed: 'Completado',
    error: 'Error',
    cancelled: 'Cancelado',
  };
  return labels[status];
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export const formatDuration = (seconds: number): string => {
  if (seconds < 60) return `${seconds}s`;
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  if (minutes < 60) return `${minutes}m ${remainingSeconds}s`;
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  return `${hours}h ${remainingMinutes}m`;
};

export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>:"/\\|?*]/g, '-')
    .replace(/\s+/g, '_')
    .trim();
};

export const validateBackupConfig = (
  config: Partial<ConnectionConfig>
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  if (config.apiUrl && !validateApiUrl(config.apiUrl)) {
    errors.apiUrl = 'URL de API inválida';
  }
  
  if (config.appName && !validateAppName(config.appName)) {
    errors.appName = 'Nombre de aplicación inválido';
  }
  
  if (config.destinationPath && !validatePath(config.destinationPath)) {
    errors.destinationPath = 'Ruta de almacenamiento inválida';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const createDefaultConfig = (): ConnectionConfig => ({
  apiUrl: 'http://127.0.0.1:8000/backup',
  appName: 'zeus-basedatos',
  destinationPath: '',
});

export const STORAGE_KEYS = {
  CONNECTION_CONFIG: 'backupflow_connection_config',
  BACKUP_HISTORY: 'backupflow_history',
} as const;

export const API_ENDPOINTS = {
  BACKUP: '/backup',
  BACKUP_STREAM: '/backup-stream',
} as const;

export const MAX_LOG_LINES = 1000;
export const MAX_HISTORY_ITEMS = 50;