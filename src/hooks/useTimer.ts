import { useState, useEffect, useCallback } from 'react';
import { Developer, Period } from '../types';
import { getCurrentPeriod, isSamePeriod } from '../utils/timeUtils';

export function useTimer(developers: Developer[], onUpdate: (developers: Developer[]) => void) {
  const [currentPeriod, setCurrentPeriod] = useState<Period>(getCurrentPeriod());

  // Verifica mudanças de período e reseta contadores
  useEffect(() => {
    const checkPeriodChange = () => {
      const newPeriod = getCurrentPeriod();
      
      if (!isSamePeriod(newPeriod.day, currentPeriod.day) ||
          !isSamePeriod(newPeriod.week, currentPeriod.week) ||
          !isSamePeriod(newPeriod.month, currentPeriod.month)) {
        
        // Reseta contadores dos períodos que mudaram
        const updatedDevelopers = developers.map(dev => ({
          ...dev,
          timers: {
            day: !isSamePeriod(newPeriod.day, currentPeriod.day) ? 0 : dev.timers.day,
            week: !isSamePeriod(newPeriod.week, currentPeriod.week) ? 0 : dev.timers.week,
            month: !isSamePeriod(newPeriod.month, currentPeriod.month) ? 0 : dev.timers.month,
          }
        }));
        
        onUpdate(updatedDevelopers);
        setCurrentPeriod(newPeriod);
      }
    };

    // Verifica a cada minuto
    const interval = setInterval(checkPeriodChange, 60000);
    return () => clearInterval(interval);
  }, [developers, currentPeriod, onUpdate]);

  // Atualiza timers em tempo real
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      let hasUpdates = false;
      
      const updatedDevelopers = developers.map(dev => {
        if (dev.isRunning && dev.startTime) {
          const elapsed = Math.floor((now - dev.startTime) / 1000);
          hasUpdates = true;
          
          return {
            ...dev,
            timers: {
              ...dev.timers,
              day: dev.timers.day + 1,
              week: dev.timers.week + 1,
              month: dev.timers.month + 1,
            }
          };
        }
        return dev;
      });
      
      if (hasUpdates) {
        onUpdate(updatedDevelopers);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [developers, onUpdate]);

  const startTimer = useCallback((developerId: string) => {
    const updatedDevelopers = developers.map(dev => 
      dev.id === developerId 
        ? { ...dev, isRunning: true, startTime: Date.now() }
        : dev
    );
    onUpdate(updatedDevelopers);
  }, [developers, onUpdate]);

  const stopTimer = useCallback((developerId: string) => {
    const updatedDevelopers = developers.map(dev => {
      if (dev.id === developerId && dev.isRunning && dev.startTime) {
        const elapsed = Math.floor((Date.now() - dev.startTime) / 1000);
        
        return {
          ...dev,
          isRunning: false,
          startTime: undefined,
          timers: {
            ...dev.timers,
            day: dev.timers.day + elapsed,
            week: dev.timers.week + elapsed,
            month: dev.timers.month + elapsed,
          }
        };
      }
      return dev;
    });
    
    onUpdate(updatedDevelopers);
  }, [developers, onUpdate]);

  return {
    currentPeriod,
    startTimer,
    stopTimer
  };
}
