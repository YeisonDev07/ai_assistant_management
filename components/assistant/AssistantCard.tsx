'use client';

import React, { useState } from 'react';
import { Edit, Trash2, GraduationCap, MoreVertical } from 'lucide-react';
import { Assistant } from '@/lib/types/assistant';
import { useRouter } from 'next/navigation';

interface AssistantCardProps {
  assistant: Assistant;
  onEdit: (assistant: Assistant) => void;
  onDelete: (id: string) => void;
}

export const AssistantCard: React.FC<AssistantCardProps> = ({
  assistant,
  onEdit,
  onDelete,
}) => {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  
  const handleTrain = () => {
    router.push(`/assistant/${assistant.id}`);
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{assistant.name}</h3>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {assistant.language}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
              {assistant.tone}
            </span>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Menú de opciones"
          >
            <MoreVertical size={20} className="text-gray-600" />
          </button>
          
          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                <button
                  onClick={() => {
                    onEdit(assistant);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <Edit size={16} />
                  Editar
                </button>
                <button
                  onClick={() => {
                    handleTrain();
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <GraduationCap size={16} />
                  Entrenar
                </button>
                <button
                  onClick={() => {
                    onDelete(assistant.id);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={16} />
                  Eliminar
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Respuestas cortas:</span>
          <span className="font-medium">{assistant.responseLength.short}%</span>
        </div>
        <div className="flex justify-between">
          <span>Respuestas medias:</span>
          <span className="font-medium">{assistant.responseLength.medium}%</span>
        </div>
        <div className="flex justify-between">
          <span>Respuestas largas:</span>
          <span className="font-medium">{assistant.responseLength.long}%</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-gray-200">
          <span>Audio habilitado:</span>
          <span className={`font-medium ${assistant.audioEnabled ? 'text-green-600' : 'text-gray-400'}`}>
            {assistant.audioEnabled ? 'Sí' : 'No'}
          </span>
        </div>
      </div>
    </div>
  );
};
