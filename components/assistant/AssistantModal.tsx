"use client";

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Modal } from "../ui/Modal";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import {
  Assistant,
  AssistantFormData,
  Language,
  Tone,
} from "@/lib/types/assistant";

// Modal de creación/edición con flujo de 2 pasos
// Paso 1: Datos básicos, Paso 2: Configuración de respuestas
interface AssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AssistantFormData) => void;
  mode: "create" | "edit";
  assistant?: Assistant | null;
  isLoading?: boolean;
}

const languageOptions = [
  { value: "Español", label: "Español" },
  { value: "Inglés", label: "Inglés" },
  { value: "Portugués", label: "Portugués" },
];

const toneOptions = [
  { value: "Formal", label: "Formal" },
  { value: "Casual", label: "Casual" },
  { value: "Profesional", label: "Profesional" },
  { value: "Amigable", label: "Amigable" },
];

export const AssistantModal: React.FC<AssistantModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  mode,
  assistant,
  isLoading = false,
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AssistantFormData>({
    defaultValues: {
      name: "",
      language: "" as Language,
      tone: "" as Tone,
      responseLength: {
        short: 33,
        medium: 34,
        long: 33,
      },
      audioEnabled: false,
    },
  });

  // Resetear el formulario cuando se abre el modal
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      if (mode === "edit" && assistant) {
        reset({
          name: assistant.name,
          language: assistant.language,
          tone: assistant.tone,
          responseLength: assistant.responseLength,
          audioEnabled: assistant.audioEnabled,
        });
      } else {
        reset({
          name: "",
          language: "" as Language,
          tone: "" as Tone,
          responseLength: {
            short: 33,
            medium: 34,
            long: 33,
          },
          audioEnabled: false,
        });
      }
    }
  }, [isOpen, mode, assistant, reset]);

  const watchedValues = watch();
  const { short, medium, long } = watchedValues.responseLength;
  const totalPercentage = short + medium + long;

  // Valida que todos los campos del paso 1 estén completos antes de avanzar
  const validateStep1 = () => {
    const { name, language, tone } = watchedValues;
    return name.length >= 3 && language && tone;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  const onFormSubmit = (data: AssistantFormData) => {
    // Valido que la suma sea exactamente 100% (requisito de la prueba técnica)
    if (totalPercentage !== 100) {
      return;
    }
    onSubmit(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "create" ? "Crear Asistente" : "Editar Asistente"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onFormSubmit)}>
        {/* Indicador de pasos */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center gap-2">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 1
                  ? "bg-blue-600 text-white"
                  : "bg-green-500 text-white"
              }`}
            >
              1
            </div>
            <div className="w-16 h-1 bg-gray-300">
              <div
                className={`h-full transition-all duration-300 ${
                  currentStep === 2 ? "bg-blue-600 w-full" : "bg-gray-300 w-0"
                }`}
              ></div>
            </div>
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep === 2
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              2
            </div>
          </div>
        </div>

        {/* Paso 1: Datos Básicos */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Datos Básicos del Asistente
            </h3>

            <Input
              label="Nombre del asistente"
              placeholder="Ej: Asistente de Ventas"
              required
              {...register("name", {
                required: "El nombre es requerido",
                minLength: {
                  value: 3,
                  message: "El nombre debe tener al menos 3 caracteres",
                },
              })}
              error={errors.name?.message}
            />

            <Controller
              name="language"
              control={control}
              rules={{ required: "El idioma es requerido" }}
              render={({ field }) => (
                <Select
                  label="Idioma"
                  options={languageOptions}
                  required
                  {...field}
                  error={errors.language?.message}
                />
              )}
            />

            <Controller
              name="tone"
              control={control}
              rules={{ required: "El tono es requerido" }}
              render={({ field }) => (
                <Select
                  label="Tono/Personalidad"
                  options={toneOptions}
                  required
                  {...field}
                  error={errors.tone?.message}
                />
              )}
            />

            <div className="flex justify-end pt-4">
              <Button
                type="button"
                onClick={handleNext}
                disabled={!validateStep1()}
              >
                Siguiente
              </Button>
            </div>
          </div>
        )}

        {/* Paso 2: Configuración de Respuestas */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Configuración de Respuestas
            </h3>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Longitud de las respuestas{" "}
                <span className="text-red-500">*</span>
              </label>
              <p className="text-sm text-gray-600">
                Indica el porcentaje de cada tipo de respuesta. La suma debe ser
                100%.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Respuestas cortas: {short}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    {...register("responseLength.short", {
                      valueAsNumber: true,
                    })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Respuestas medias: {medium}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    {...register("responseLength.medium", {
                      valueAsNumber: true,
                    })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Respuestas largas: {long}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    {...register("responseLength.long", {
                      valueAsNumber: true,
                    })}
                    className="w-full"
                  />
                </div>
              </div>

              <div
                className={`p-3 rounded-lg ${
                  totalPercentage === 100
                    ? "bg-green-50 border border-green-200"
                    : "bg-red-50 border border-red-200"
                }`}
              >
                <p
                  className={`text-sm font-medium ${
                    totalPercentage === 100 ? "text-green-800" : "text-red-800"
                  }`}
                >
                  Total: {totalPercentage}%
                  {totalPercentage !== 100 && " (debe ser exactamente 100%)"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="audioEnabled"
                {...register("audioEnabled")}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="audioEnabled" className="text-sm text-gray-700">
                Habilitar respuestas de audio
              </label>
            </div>

            <div className="flex justify-between pt-4">
              <Button type="button" variant="secondary" onClick={handleBack}>
                Atrás
              </Button>
              <Button
                type="submit"
                disabled={totalPercentage !== 100 || isLoading}
                isLoading={isLoading}
              >
                {mode === "create" ? "Crear Asistente" : "Guardar Cambios"}
              </Button>
            </div>
          </div>
        )}
      </form>
    </Modal>
  );
};
