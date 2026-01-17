import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAssistants,
  getAssistantById,
  createAssistant,
  updateAssistant,
  deleteAssistant,
  updateAssistantRules,
} from "../services/assistantService";
import { Assistant, AssistantFormData } from "../types/assistant";

// Hooks personalizados de React Query para manejar todas las operaciones de asistentes
// React Query maneja automáticamente: caché, loading states, error handling, revalidación

// Query keys - las uso para identificar y cachear las queries
export const assistantKeys = {
  all: ["assistants"] as const,
  detail: (id: string) => ["assistants", id] as const,
};

// Hook para obtener todos los asistentes
export const useAssistants = () => {
  return useQuery({
    queryKey: assistantKeys.all,
    queryFn: getAssistants,
  });
};

// Hook para obtener un asistente por ID
export const useAssistant = (id: string) => {
  return useQuery({
    queryKey: assistantKeys.detail(id),
    queryFn: () => getAssistantById(id),
    enabled: !!id,
  });
};

// Hook para crear un asistente
export const useCreateAssistant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssistantFormData) => createAssistant(data),
    onSuccess: () => {
      // Invalidar la query de todos los asistentes para refrescar la lista
      queryClient.invalidateQueries({ queryKey: assistantKeys.all });
    },
  });
};

// Hook para actualizar un asistente
export const useUpdateAssistant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Assistant> }) =>
      updateAssistant(id, data),
    onMutate: async ({ id, data }) => {
      // Cancelar queries en curso
      await queryClient.cancelQueries({ queryKey: assistantKeys.detail(id) });

      // Snapshot del valor anterior
      const previousAssistant = queryClient.getQueryData<Assistant>(
        assistantKeys.detail(id)
      );

      // Optimistic update
      if (previousAssistant) {
        queryClient.setQueryData<Assistant>(assistantKeys.detail(id), {
          ...previousAssistant,
          ...data,
        });
      }

      return { previousAssistant };
    },
    onError: (err, { id }, context) => {
      // Revertir al valor anterior en caso de error
      if (context?.previousAssistant) {
        queryClient.setQueryData(
          assistantKeys.detail(id),
          context.previousAssistant
        );
      }
    },
    onSuccess: () => {
      // Invalido la query para que React Query vuelva a fetchar los datos
      // Esto asegura que tengo la data más reciente del "servidor"
      queryClient.invalidateQueries({ queryKey: assistantKeys.all });
    },
  });
};

// Hook para eliminar un asistente
// Implementé optimistic update para que la UI se actualice instantáneamente
export const useDeleteAssistant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteAssistant(id),
    onMutate: async (id) => {
      // Cancelo queries en curso para evitar que sobrescriban mi update optimista
      await queryClient.cancelQueries({ queryKey: assistantKeys.all });

      // Snapshot del valor anterior
      const previousAssistants = queryClient.getQueryData<Assistant[]>(
        assistantKeys.all
      );

      // Optimistic update: remover el asistente de la lista
      if (previousAssistants) {
        queryClient.setQueryData<Assistant[]>(
          assistantKeys.all,
          previousAssistants.filter((assistant) => assistant.id !== id)
        );
      }

      return { previousAssistants };
    },
    onError: (err, id, context) => {
      // Revertir al valor anterior en caso de error
      if (context?.previousAssistants) {
        queryClient.setQueryData(assistantKeys.all, context.previousAssistants);
      }
    },
    onSuccess: () => {
      // Invalidar queries para refrescar los datos
      queryClient.invalidateQueries({ queryKey: assistantKeys.all });
    },
  });
};

// Hook para actualizar las reglas de entrenamiento
export const useUpdateAssistantRules = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, rules }: { id: string; rules: string }) =>
      updateAssistantRules(id, rules),
    onSuccess: (data, { id }) => {
      // Actualizar el cache del asistente específico
      queryClient.setQueryData(assistantKeys.detail(id), data);
      // Invalidar la lista de asistentes
      queryClient.invalidateQueries({ queryKey: assistantKeys.all });
    },
  });
};
