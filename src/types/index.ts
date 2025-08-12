export interface Developer {
  id: string;
  name: string;
  timers: {
    day: number;    // acumulado em segundos
    week: number;
    month: number;
  };
  isRunning: boolean;
  startTime?: number; // timestamp de quando iniciou o timer
}

export interface Period {
  day: string;   // formato YYYY-MM-DD
  week: string;  // formato YYYY-WW (ano-semana ISO)
  month: string; // formato YYYY-MM
}

export interface TimerState {
  developers: Developer[];
  currentPeriod: Period;
}
