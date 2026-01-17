"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AssistantCard } from "@/components/assistant/AssistantCard";
import { AssistantModal } from "@/components/assistant/AssistantModal";
import { EmptyState } from "@/components/assistant/EmptyState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { useAssistantStore } from "@/lib/store/useAssistantStore";
import {
  useAssistants,
  useCreateAssistant,
  useUpdateAssistant,
  useDeleteAssistant,
} from "@/lib/hooks/useAssistantQueries";
import { Assistant, AssistantFormData } from "@/lib/types/assistant";

// Página principal - Listado de asistentes
export default function HomePage() {
  // Estado para el diálogo de confirmación de eliminación
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    assistantId: string | null;
  }>({
    isOpen: false,
    assistantId: null,
  });

  const { showToast, ToastContainer } = useToast();

  const {
    isModalOpen,
    modalMode,
    selectedAssistant,
    openCreateModal,
    openEditModal,
    closeModal,
  } = useAssistantStore();

  const { data: assistants, isLoading, error } = useAssistants();
  const createMutation = useCreateAssistant();
  const updateMutation = useUpdateAssistant();
  const deleteMutation = useDeleteAssistant();

  const handleCreate = (data: AssistantFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        showToast("Asistente creado exitosamente", "success");
        closeModal();
      },
      onError: () => {
        showToast("Error al crear el asistente", "error");
      },
    });
  };

  const handleEdit = (data: AssistantFormData) => {
    if (!selectedAssistant) return;

    updateMutation.mutate(
      { id: selectedAssistant.id, data },
      {
        onSuccess: () => {
          showToast("Asistente actualizado exitosamente", "success");
          closeModal();
        },
        onError: () => {
          showToast("Error al actualizar el asistente", "error");
        },
      }
    );
  };

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm({ isOpen: true, assistantId: id });
  };

  const handleDeleteConfirm = () => {
    if (!deleteConfirm.assistantId) return;

    deleteMutation.mutate(deleteConfirm.assistantId, {
      onSuccess: () => {
        showToast("Asistente eliminado exitosamente", "success");
        setDeleteConfirm({ isOpen: false, assistantId: null });
      },
      onError: (error: Error) => {
        showToast(error.message || "Error al eliminar el asistente", "error");
        setDeleteConfirm({ isOpen: false, assistantId: null });
      },
    });
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Error al cargar los asistentes
          </h2>
          <p className="text-gray-600">
            Por favor, intenta recargar la página.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />

      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Gestión de Asistentes IA
              </h1>
              <p className="text-gray-600 mt-1">
                Administra tus asistentes de IA para automatizar interacciones
                con leads
              </p>
            </div>
            {assistants && assistants.length > 0 && (
              <Button onClick={openCreateModal}>
                <Plus size={20} className="mr-2" />
                Crear Asistente
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <LoadingSpinner />
        ) : assistants && assistants.length === 0 ? (
          <EmptyState onCreateClick={openCreateModal} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assistants?.map((assistant) => (
              <AssistantCard
                key={assistant.id}
                assistant={assistant}
                onEdit={openEditModal}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal de Creación/Edición */}
      <AssistantModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={modalMode === "create" ? handleCreate : handleEdit}
        mode={modalMode}
        assistant={selectedAssistant}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      {/* Diálogo de Confirmación de Eliminación */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, assistantId: null })}
        onConfirm={handleDeleteConfirm}
        title="Eliminar Asistente"
        message="¿Estás seguro de que deseas eliminar este asistente? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Cancelar"
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
