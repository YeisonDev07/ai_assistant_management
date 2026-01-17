import { create } from "zustand";
import { Assistant, ChatMessage } from "../types/assistant";

// Mi primer store con Zustand! Bastante más simple que Redux
// Lo uso principalmente para manejar el historial del chat por asistente
interface AssistantStore {
  // Estado del modal
  isModalOpen: boolean;
  modalMode: "create" | "edit";
  selectedAssistant: Assistant | null;

  // Historial de mensajes del chat por asistente
  // Uso Record para indexar por ID del asistente: { "1": [...mensajes], "2": [...mensajes] }
  chatHistory: Record<string, ChatMessage[]>;

  // Indicador de "escribiendo" en el chat
  isAssistantTyping: boolean;

  // Acciones del modal
  openCreateModal: () => void;
  openEditModal: (assistant: Assistant) => void;
  closeModal: () => void;

  // Acciones del asistente seleccionado
  setSelectedAssistant: (assistant: Assistant | null) => void;

  // Acciones del chat
  addMessage: (assistantId: string, message: ChatMessage) => void;
  clearChatHistory: (assistantId: string) => void;
  setIsAssistantTyping: (isTyping: boolean) => void;
}

export const useAssistantStore = create<AssistantStore>((set) => ({
  // Estado inicial
  isModalOpen: false,
  modalMode: "create",
  selectedAssistant: null,
  chatHistory: {},
  isAssistantTyping: false,

  // Implementación de acciones
  openCreateModal: () =>
    set({ isModalOpen: true, modalMode: "create", selectedAssistant: null }),

  openEditModal: (assistant: Assistant) =>
    set({ isModalOpen: true, modalMode: "edit", selectedAssistant: assistant }),

  closeModal: () => set({ isModalOpen: false, selectedAssistant: null }),

  setSelectedAssistant: (assistant: Assistant | null) =>
    set({ selectedAssistant: assistant }),

  // Agrega un mensaje al historial del asistente específico
  // Si no existe historial para ese asistente, crea un array nuevo
  addMessage: (assistantId: string, message: ChatMessage) =>
    set((state) => ({
      chatHistory: {
        ...state.chatHistory,
        [assistantId]: [...(state.chatHistory[assistantId] || []), message],
      },
    })),

  clearChatHistory: (assistantId: string) =>
    set((state) => ({
      chatHistory: {
        ...state.chatHistory,
        [assistantId]: [],
      },
    })),

  setIsAssistantTyping: (isTyping: boolean) =>
    set({ isAssistantTyping: isTyping }),
}));
