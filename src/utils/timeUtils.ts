/**
 * Converte segundos em formato HH:MM:SS
 */
export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Obtém o período atual (dia, semana, mês)
 */
export const getCurrentPeriod = (): { day: string; week: string; month: string } => {
  const now = new Date();
  
  // Dia atual (YYYY-MM-DD)
  const day = now.toISOString().split('T')[0];
  
  // Semana ISO (YYYY-WW)
  const weekStart = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now.getTime() - weekStart.getTime()) / (24 * 60 * 60 * 1000));
  const weekNumber = Math.ceil((days + weekStart.getDay() + 1) / 7);
  const week = `${now.getFullYear()}-W${weekNumber.toString().padStart(2, '0')}`;
  
  // Mês atual (YYYY-MM)
  const month = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}`;
  
  return { day, week, month };
};

/**
 * Verifica se dois períodos são iguais
 */
export const isSamePeriod = (period1: string, period2: string): boolean => {
  return period1 === period2;
};

/**
 * Gera um ID único
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
