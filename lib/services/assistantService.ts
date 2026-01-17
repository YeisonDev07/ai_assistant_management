import { Assistant, AssistantFormData } from "../types/assistant";

// Servicios mock para simular un backend
// En producción esto se reemplazaría con llamadas fetch() o axios a una API real

// Datos iniciales de ejemplo (los que vienen en la prueba técnica)
const initialAssistants: Assistant[] = [
  {
    id: "1",
    name: "Asistente de Ventas",
    language: "Español",
    tone: "Profesional",
    responseLength: {
      short: 30,
      medium: 50,
      long: 20,
    },
    audioEnabled: true,
    rules:
      "Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos.",
  },
  {
    id: "2",
    name: "Soporte Técnico",
    language: "Inglés",
    tone: "Amigable",
    responseLength: {
      short: 20,
      medium: 30,
      long: 50,
    },
    audioEnabled: false,
    rules:
      "Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes de continuar.",
  },
];

// Simulo una "base de datos" en memoria
// Los datos se pierden al refrescar la página (localStorage sería una mejora fácil)
let assistantsDB: Assistant[] = [...initialAssistants];

// Función helper para simular delay de red (hace más realista la experiencia)
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Simula errores ocasionales - agregué esto para practicar manejo de errores
const shouldFail = (probability: number = 0.1): boolean => {
  return Math.random() < probability;
};

// Obtener todos los asistentes
export const getAssistants = async (): Promise<Assistant[]> => {
  await delay(300);
  return [...assistantsDB];
};

// Obtener un asistente por ID
export async function getAssistantById(
  id: string
): Promise<Assistant | undefined> {
  await delay(200);
  return assistantsDB.find((assistant) => assistant.id === id);
}

// Crear un nuevo asistente
export const createAssistant = async (
  data: AssistantFormData
): Promise<Assistant> => {
  await delay(400);

  const newAssistant: Assistant = {
    id: Date.now().toString(),
    ...data,
    rules: "",
  };

  assistantsDB.push(newAssistant);
  return newAssistant;
};

// Actualizar un asistente existente
export const updateAssistant = async (
  id: string,
  data: Partial<Assistant>
): Promise<Assistant> => {
  await delay(350);

  const index = assistantsDB.findIndex((assistant) => assistant.id === id);
  if (index === -1) {
    throw new Error("Asistente no encontrado");
  }

  assistantsDB[index] = { ...assistantsDB[index], ...data };
  return assistantsDB[index];
};

// Eliminar un asistente
export const deleteAssistant = async (id: string): Promise<void> => {
  await delay(300);

  // Simular error ocasional en eliminación (10% de probabilidad)
  if (shouldFail(0.1)) {
    throw new Error(
      "Error al eliminar el asistente. Por favor, intenta de nuevo."
    );
  }

  assistantsDB = assistantsDB.filter((assistant) => assistant.id !== id);
};

// Actualizar las reglas de entrenamiento de un asistente
export const updateAssistantRules = async (
  id: string,
  rules: string
): Promise<Assistant> => {
  await delay(500);
  return updateAssistant(id, { rules });
};

// Respuestas predefinidas para el chat simulado
// TODO: En el futuro esto podría venir de una API que use GPT o Claude
const chatResponses = [
  "Entendido, ¿en qué más puedo ayudarte?",
  "Esa es una excelente pregunta. Déjame explicarte...",
  "Claro, con gusto te ayudo con eso.",
  "¿Podrías darme más detalles sobre tu consulta?",
  "Perfecto, he registrado esa información.",
  "Excelente punto. Permíteme darte más contexto sobre eso.",
  "Comprendo tu situación. Te sugiero lo siguiente...",
  "Esa es una buena observación. Vamos a profundizar en ello.",
];

// Obtener una respuesta simulada del asistente
export const getSimulatedResponse = async (
  message: string
): Promise<string> => {
  // Simular delay de "escribiendo" (1-2 segundos)
  await delay(1000 + Math.random() * 1000);

  // Retornar una respuesta aleatoria
  const randomIndex = Math.floor(Math.random() * chatResponses.length);
  return chatResponses[randomIndex];
};
