import React, { useCallback } from 'react';
import { Developer } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTimer } from './hooks/useTimer';
import { AddDeveloperForm } from './components/AddDeveloperForm';
import { DeveloperList } from './components/DeveloperList';
import './App.css';

const STORAGE_KEY = 'gestor-tempo-developers';

function App() {
  const [developers, setDevelopers] = useLocalStorage<Developer[]>(STORAGE_KEY, []);
  
  const { currentPeriod, startTimer, stopTimer } = useTimer(developers, setDevelopers);

  const handleAddDeveloper = useCallback((developer: Developer) => {
    setDevelopers(prev => [...prev, developer]);
  }, [setDevelopers]);

  const handleStartTimer = useCallback((developerId: string) => {
    startTimer(developerId);
  }, [startTimer]);

  const handleStopTimer = useCallback((developerId: string) => {
    stopTimer(developerId);
  }, [stopTimer]);

  const handleDeleteDeveloper = useCallback((developerId: string) => {
    setDevelopers(prev => prev.filter(dev => dev.id !== developerId));
  }, [setDevelopers]);

  const existingNames = developers.map(dev => dev.name.toLowerCase());

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>⏱️ Gestor Tempo</h1>
          <p className="header-subtitle">Controle de Atendimento - Gestores e Desenvolvedores</p>
          <div className="current-period">
            <span className="period-item">
              <strong>Hoje:</strong> {new Date().toLocaleDateString('pt-BR')}
            </span>
            <span className="period-item">
              <strong>Semana:</strong> {currentPeriod.week}
            </span>
            <span className="period-item">
              <strong>Mês:</strong> {currentPeriod.month}
            </span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <AddDeveloperForm
            onAddDeveloper={handleAddDeveloper}
            existingNames={existingNames}
          />
          
          <DeveloperList
            developers={developers}
            onStartTimer={handleStartTimer}
            onStopTimer={handleStopTimer}
            onDeleteDeveloper={handleDeleteDeveloper}
          />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Sistema de controle de tempo desenvolvido para gestores acompanharem 
            o tempo de atendimento com desenvolvedores.
          </p>
          <p className="footer-note">
            💾 Dados salvos localmente no seu navegador
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
