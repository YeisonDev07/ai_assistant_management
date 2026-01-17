"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Send, RotateCcw, Loader2 } from "lucide-react";
import {
  useAssistant,
  useUpdateAssistantRules,
} from "@/lib/hooks/useAssistantQueries";
import { useAssistantStore } from "@/lib/store/useAssistantStore";
import { getSimulatedResponse } from "@/lib/services/assistantService";
import { Button } from "@/components/ui/Button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useToast } from "@/components/ui/Toast";
import { ChatMessage } from "@/lib/types/assistant";

// Página de entrenamiento de un asistente específico
// Incluye: editor de reglas + chat simulado para probar
export default function AssistantTrainingPage() {
  const params = useParams();
  const router = useRouter();
  const assistantId = params.id as string;

  const [rules, setRules] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const { showToast, ToastContainer } = useToast();

  const { data: assistant, isLoading } = useAssistant(assistantId);
  const updateRulesMutation = useUpdateAssistantRules();

  const {
    chatHistory,
    isAssistantTyping,
    addMessage,
    clearChatHistory,
    setIsAssistantTyping,
  } = useAssistantStore();

  const messages = chatHistory[assistantId] || [];

  useEffect(() => {
    if (assistant?.rules) {
      setRules(assistant.rules);
    }
  }, [assistant]);

  // Auto-scroll al último mensaje cuando se agregan nuevos mensajes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAssistantTyping]);

  const handleSaveRules = () => {
    updateRulesMutation.mutate(
      { id: assistantId, rules },
      {
        onSuccess: () => {
          showToast("Entrenamiento guardado exitosamente", "success");
        },
        onError: () => {
          showToast("Error al guardar el entrenamiento", "error");
        },
      }
    );
  };

  const handleSendMessage = async () => {
    if (!userMessage.trim()) return;

    // console.log('Enviando mensaje:', userMessage); // Lo usaba para debug

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: userMessage,
      timestamp: new Date(),
    };

    addMessage(assistantId, newUserMessage);
    setUserMessage("");

    // Simular que el asistente está escribiendo
    setIsAssistantTyping(true);

    try {
      const response = await getSimulatedResponse(userMessage);

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };

      addMessage(assistantId, assistantMessage);
    } catch (error) {
      showToast("Error al obtener respuesta del asistente", "error");
    } finally {
      setIsAssistantTyping(false);
    }
  };

  const handleResetChat = () => {
    clearChatHistory(assistantId);
    showToast("Conversación reiniciada", "info");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  if (!assistant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Asistente no encontrado
          </h2>
          <Button onClick={() => router.push("/")}>Volver al inicio</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />

      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            Volver al listado
          </button>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {assistant.name}
            </h1>
            <div className="flex gap-2 mt-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {assistant.language}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                {assistant.tone}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sección de Entrenamiento */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Entrenamiento del Asistente
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instrucciones / Reglas
                </label>
                <textarea
                  value={rules}
                  onChange={(e) => setRules(e.target.value)}
                  placeholder="Escribe las instrucciones y reglas para el asistente..."
                  className="w-full h-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-900 bg-white"
                />
              </div>

              <Button
                onClick={handleSaveRules}
                isLoading={updateRulesMutation.isPending}
                className="w-full"
              >
                Guardar Entrenamiento
              </Button>
            </div>
          </div>

          {/* Sección de Chat Simulado */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">
                Chat Simulado
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetChat}
                disabled={messages.length === 0}
              >
                <RotateCcw size={16} className="mr-2" />
                Reiniciar
              </Button>
            </div>

            {/* Área de mensajes */}
            <div className="flex-1 overflow-y-auto mb-4 space-y-4 min-h-[400px] max-h-[500px]">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <p>Inicia una conversación con el asistente</p>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-2 rounded-lg ${
                          message.role === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200 text-gray-900"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}

                  {isAssistantTyping && (
                    <div className="flex justify-start">
                      <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg flex items-center gap-2">
                        <Loader2 size={16} className="animate-spin" />
                        <span className="text-sm">Escribiendo...</span>
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </>
              )}
            </div>

            {/* Input de mensaje */}
            <div className="flex gap-2">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Escribe un mensaje..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white"
                disabled={isAssistantTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!userMessage.trim() || isAssistantTyping}
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
