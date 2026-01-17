import React from 'react';
import { Bot } from 'lucide-react';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  onCreateClick: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onCreateClick }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-gray-100 rounded-full p-6 mb-4">
        <Bot size={64} className="text-gray-400" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
        No hay asistentes creados
      </h3>
      <p className="text-gray-600 text-center mb-6 max-w-md">
        Comienza creando tu primer asistente de IA para automatizar interacciones con leads.
      </p>
      <Button onClick={onCreateClick}>Crear Primer Asistente</Button>
    </div>
  );
};
