
import React, { useState, useEffect } from 'react';
import { Persona } from '../types';
import { PREDEFINED_PERSONAS } from '../constants';

interface PersonaSelectorProps {
  onPersonaChange: (instruction: string) => void;
}

const PersonaSelector: React.FC<PersonaSelectorProps> = ({ onPersonaChange }) => {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>(PREDEFINED_PERSONAS[0].id);
  const [customInstruction, setCustomInstruction] = useState<string>('');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  useEffect(() => {
    // Initialize with the instruction of the first predefined persona
    const initialPersona = PREDEFINED_PERSONAS.find(p => p.id === selectedPersonaId);
    if (initialPersona) {
      onPersonaChange(initialPersona.instruction);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  const handlePersonaSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPersonaId = e.target.value;
    setSelectedPersonaId(newPersonaId);
    setIsCustomMode(newPersonaId === 'custom');

    if (newPersonaId === 'custom') {
      onPersonaChange(customInstruction); // Apply existing custom instruction, if any
    } else {
      const persona = PREDEFINED_PERSONAS.find(p => p.id === newPersonaId);
      if (persona) {
        onPersonaChange(persona.instruction);
      }
    }
  };

  const handleCustomInstructionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCustomInstruction(e.target.value);
    onPersonaChange(e.target.value); // Immediately update persona instruction for custom mode
  };

  return (
    <div className="p-4 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 rounded-t-lg">
      <div className="mb-2">
        <label htmlFor="persona-select" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
          Select AI Persona:
        </label>
        <select
          id="persona-select"
          className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
          value={selectedPersonaId}
          onChange={handlePersonaSelectChange}
        >
          {PREDEFINED_PERSONAS.map((persona) => (
            <option key={persona.id} value={persona.id}>
              {persona.name}
            </option>
          ))}
          <option value="custom">Custom Persona...</option>
        </select>
      </div>

      {isCustomMode && (
        <div>
          <label htmlFor="custom-instruction" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1 mt-3">
            Custom Instruction:
          </label>
          <textarea
            id="custom-instruction"
            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100 resize-y min-h-[80px]"
            placeholder="e.g., You are a futuristic robot designed to assist with scheduling."
            value={customInstruction}
            onChange={handleCustomInstructionChange}
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            The AI will adapt its responses based on this instruction.
          </p>
        </div>
      )}
    </div>
  );
};

export default PersonaSelector;
