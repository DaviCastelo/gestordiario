import React, { useState } from 'react';
import { Developer } from '../types';
import { generateId } from '../utils/timeUtils';
import './AddDeveloperForm.css';

interface AddDeveloperFormProps {
  onAddDeveloper: (developer: Developer) => void;
  existingNames: string[];
}

export const AddDeveloperForm: React.FC<AddDeveloperFormProps> = ({ 
  onAddDeveloper, 
  existingNames 
}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      setError('Por favor, insira um nome');
      return;
    }
    
    if (existingNames.includes(trimmedName.toLowerCase())) {
      setError('Já existe um desenvolvedor com este nome');
      return;
    }
    
    const newDeveloper: Developer = {
      id: generateId(),
      name: trimmedName,
      timers: {
        day: 0,
        week: 0,
        month: 0
      },
      isRunning: false
    };
    
    onAddDeveloper(newDeveloper);
    setName('');
    setError('');
  };

  return (
    <div className="add-developer-form">
      <h2>Adicionar Desenvolvedor</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Nome do desenvolvedor"
            className="name-input"
          />
          <button type="submit" className="add-button">
            Adicionar
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
};
