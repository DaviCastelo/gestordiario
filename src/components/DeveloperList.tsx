import React from 'react';
import { Developer } from '../types';
import { DeveloperItem } from './DeveloperItem';
import './DeveloperList.css';

interface DeveloperListProps {
  developers: Developer[];
  onStartTimer: (id: string) => void;
  onStopTimer: (id: string) => void;
  onDeleteDeveloper: (id: string) => void;
}

export const DeveloperList: React.FC<DeveloperListProps> = ({
  developers,
  onStartTimer,
  onStopTimer,
  onDeleteDeveloper
}) => {
  if (developers.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>Nenhum desenvolvedor cadastrado</h3>
        <p>Adicione seu primeiro desenvolvedor para começar a controlar o tempo de atendimento.</p>
      </div>
    );
  }

  return (
    <div className="developer-list">
      <div className="list-header">
        <h2>Desenvolvedores ({developers.length})</h2>
        <div className="list-stats">
          <span className="stat-item">
            <span className="stat-label">Ativos:</span>
            <span className="stat-value">{developers.filter(d => d.isRunning).length}</span>
          </span>
          <span className="stat-item">
            <span className="stat-label">Total hoje:</span>
            <span className="stat-value">
              {formatTotalTime(developers.reduce((sum, d) => sum + d.timers.day, 0))}
            </span>
          </span>
        </div>
      </div>
      
      <div className="list-content">
        {developers.map(developer => (
          <DeveloperItem
            key={developer.id}
            developer={developer}
            onStartTimer={onStartTimer}
            onStopTimer={onStopTimer}
            onDeleteDeveloper={onDeleteDeveloper}
          />
        ))}
      </div>
    </div>
  );
};

// Função auxiliar para formatar tempo total
const formatTotalTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};
