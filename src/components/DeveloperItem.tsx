import React from 'react';
import { Developer } from '../types';
import { formatTime } from '../utils/timeUtils';
import './DeveloperItem.css';

interface DeveloperItemProps {
  developer: Developer;
  onStartTimer: (id: string) => void;
  onStopTimer: (id: string) => void;
  onDeleteDeveloper: (id: string) => void;
}

export const DeveloperItem: React.FC<DeveloperItemProps> = ({
  developer,
  onStartTimer,
  onStopTimer,
  onDeleteDeveloper
}) => {
  const handleDelete = () => {
    if (window.confirm(`Tem certeza que deseja excluir ${developer.name}?`)) {
      onDeleteDeveloper(developer.id);
    }
  };

  const getButtonText = () => {
    if (developer.isRunning) {
      return 'Continuando...';
    }
    return developer.timers.day > 0 ? 'Continuar' : 'Iniciar';
  };

  return (
    <div className={`developer-item ${developer.isRunning ? 'running' : ''}`}>
      <div className="developer-name">
        <span className="name">{developer.name}</span>
        {developer.isRunning && <span className="status-indicator">●</span>}
      </div>
      
      <div className="timer-columns">
        <div className="time-column">
          <div className="time-label">Hoje</div>
          <div className="time-value">{formatTime(developer.timers.day)}</div>
        </div>
        
        <div className="time-column">
          <div className="time-label">Semana</div>
          <div className="time-value">{formatTime(developer.timers.week)}</div>
        </div>
        
        <div className="time-column">
          <div className="time-label">Mês</div>
          <div className="time-value">{formatTime(developer.timers.month)}</div>
        </div>
      </div>
      
      <div className="action-buttons">
        <button
          className={`action-button start-button ${developer.isRunning ? 'disabled' : ''}`}
          onClick={() => onStartTimer(developer.id)}
          disabled={developer.isRunning}
          title={developer.isRunning ? 'Timer já está rodando' : 'Iniciar timer'}
        >
          {getButtonText()}
        </button>
        
        <button
          className={`action-button stop-button ${!developer.isRunning ? 'disabled' : ''}`}
          onClick={() => onStopTimer(developer.id)}
          disabled={!developer.isRunning}
          title={developer.isRunning ? 'Parar timer' : 'Timer não está rodando'}
        >
          Parar
        </button>
        
        <button
          className="action-button delete-button"
          onClick={handleDelete}
          title="Excluir desenvolvedor"
        >
          Excluir
        </button>
      </div>
    </div>
  );
};
