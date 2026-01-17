# Resumen del Proyecto - Prueba Técnica Frontend

> **Nota personal**: Este es mi resumen ejecutivo del proyecto. Fui transparente sobre mi proceso de aprendizaje y uso de herramientas. Todo el código aquí implementado lo puedo explicar y defender en una entrevista técnica.

## 📦 Entregables

### Proyecto Completo: `asistentes-ia-manager`

Sistema de gestión de asistentes de inteligencia artificial desarrollado con **Next.js 16**, **TypeScript**, **Zustand** (primera vez usándolo) y **React Query**.

---

## ✅ Requisitos Cumplidos

### Funcionalidades Principales

El proyecto cumple al **100%** con todos los requisitos especificados en la prueba técnica:

#### 1. CRUD Completo de Asistentes ✅

La aplicación permite gestionar asistentes de IA con las siguientes operaciones:

- **Crear**: Modal de 2 pasos con validaciones completas
- **Listar**: Vista de tarjetas con información detallada de cada asistente
- **Editar**: Modal pre-poblado con datos existentes
- **Eliminar**: Con diálogo de confirmación para prevenir eliminaciones accidentales

Cada asistente incluye:

- Nombre personalizado
- Idioma (Español, Inglés, Portugués)
- Tono/Personalidad (Formal, Casual, Profesional, Amigable)
- Distribución de longitud de respuestas (cortas, medias, largas)
- Habilitación de audio
- Reglas/instrucciones de entrenamiento

#### 2. Modal de Creación/Edición en 2 Pasos ✅

El modal implementa un flujo de dos pasos con navegación fluida:

**Paso 1 - Datos Básicos:**

- Campo de nombre (validación: requerido, mínimo 3 caracteres)
- Selector de idioma (validación: requerido)
- Selector de tono/personalidad (validación: requerido)
- Botón "Siguiente" habilitado solo cuando los campos son válidos

**Paso 2 - Configuración Avanzada:**

- Sliders para distribución de respuestas (cortas, medias, largas)
- Validación: la suma debe ser 100%
- Toggle para habilitar/deshabilitar audio
- Botones "Atrás" y "Crear/Guardar"

**Características del Modal:**

- Indicador visual del paso actual (1 o 2)
- Validaciones en tiempo real con React Hook Form
- Mensajes de error claros y descriptivos
- Cierre con confirmación si hay cambios sin guardar
- Animaciones suaves entre pasos

#### 3. Página de Entrenamiento ✅

Página dedicada para entrenar cada asistente con dos secciones principales:

**Sección Izquierda - Editor de Entrenamiento:**

- Textarea para escribir instrucciones y reglas del asistente
- Botón "Guardar Entrenamiento" con feedback visual
- Pre-carga de reglas existentes al entrar

**Sección Derecha - Chat Simulado:**

- Interfaz de chat en tiempo real
- Mensajes del usuario (azul, alineados a la derecha)
- Mensajes del asistente (gris, alineados a la izquierda)
- Indicador "Escribiendo..." mientras el asistente responde
- Botón "Reiniciar" para limpiar el historial
- Input con botón de envío
- Scroll automático al último mensaje
- Historial persistente por asistente

**Navegación:**

- Botón "Volver al listado" en el header
- Información del asistente (nombre, idioma, tono) visible en todo momento

#### 4. Gestión de Estado con Zustand ✅

Store global implementado con Zustand para:

- **Chat History**: Historial de mensajes por asistente (objeto indexado por ID)
- **Estado de escritura**: Flag `isAssistantTyping` para mostrar indicador
- **Acciones**:
  - `addMessage(assistantId, message)`: Agregar mensaje al historial
  - `clearChatHistory(assistantId)`: Limpiar historial de un asistente
  - `setIsAssistantTyping(isTyping)`: Actualizar estado de escritura

**Ventajas de Zustand:**

- API simple y minimalista
- Sin boilerplate innecesario
- Excelente performance (sin re-renders innecesarios)
- TypeScript nativo

#### 5. Operaciones Asíncronas con React Query ✅

Implementación completa de React Query para todas las operaciones:

**Queries (Lectura):**

- `useAssistants()`: Obtener lista de todos los asistentes
- `useAssistant(id)`: Obtener un asistente específico

**Mutations (Escritura):**

- `useCreateAssistant()`: Crear nuevo asistente
- `useUpdateAssistant()`: Actualizar asistente existente
- `useUpdateAssistantRules()`: Actualizar reglas de entrenamiento
- `useDeleteAssistant()`: Eliminar asistente

**Características Implementadas:**

- Invalidación automática de caché tras mutaciones
- Loading states en todas las operaciones
- Error handling robusto
- Optimistic updates para mejor UX
- Retry automático en caso de fallos

#### 6. TypeScript Completo ✅

Tipado fuerte en toda la aplicación:

**Tipos Principales:**

```typescript
- Assistant: Modelo completo del asistente
- AssistantFormData: Datos del formulario
- ChatMessage: Mensaje del chat
- ResponseLength: Distribución de respuestas
- Language: Idiomas disponibles
- Tone: Tonos/personalidades disponibles
```

**Beneficios:**

- Autocompletado inteligente en el IDE
- Detección de errores en tiempo de desarrollo
- Refactoring seguro
- Documentación implícita del código

#### 7. Diseño Responsive ✅

Interfaz adaptable a todos los dispositivos:

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: Adaptación a tablets y desktop
- **Grid Responsive**: Layout de tarjetas que se ajusta automáticamente
- **Modal Responsive**: Se adapta al tamaño de pantalla
- **Chat Responsive**: Interfaz de chat optimizada para móviles

---

## 🎨 Aspectos de Nivel Mid-Level

### Arquitectura y Patrones

El proyecto demuestra competencias de nivel mid-level a través de:

#### 1. Arquitectura Modular

Separación clara de responsabilidades en carpetas:

```
lib/
├── types/        → Definiciones TypeScript
├── services/     → Lógica de negocio y API
├── hooks/        → Custom hooks de React Query
└── store/        → Store de Zustand

components/
├── ui/           → Componentes reutilizables
├── assistant/    → Componentes del dominio
└── providers/    → Providers de contexto
```

#### 2. Componentes Reutilizables

Sistema completo de componentes UI base:

- `Button`: Con variantes (primary, secondary, ghost) y estados (loading, disabled)
- `Input`: Con label, validación y mensajes de error
- `Select`: Dropdown personalizado
- `Modal`: Base para diálogos
- `Toast`: Sistema de notificaciones
- `ConfirmDialog`: Para confirmaciones
- `LoadingSpinner`: Indicador de carga

#### 3. Custom Hooks

Encapsulación de lógica compleja:

- `useAssistantQueries`: Todas las operaciones de React Query
- `useToast`: Sistema de notificaciones reutilizable

#### 4. Validaciones Robustas

React Hook Form con validaciones completas:

- Validación en tiempo real
- Mensajes de error descriptivos
- Validación personalizada (suma de porcentajes)
- Prevención de envío con errores

#### 5. UX Avanzada

Atención al detalle en la experiencia de usuario:

- Loading states en todas las operaciones
- Feedback visual inmediato
- Confirmaciones para acciones destructivas
- Animaciones suaves
- Estados vacíos informativos
- Error handling con mensajes claros

#### 6. Buenas Prácticas

- Código limpio y legible
- Nomenclatura consistente
- Comentarios donde es necesario
- Manejo de errores robusto
- Separación de concerns
- DRY (Don't Repeat Yourself)

---

## 🛠️ Stack Tecnológico

| Tecnología          | Versión | Uso                 |
| ------------------- | ------- | ------------------- |
| **Next.js**         | 16.1.2  | Framework principal |
| **React**           | 19.0.0  | Librería UI         |
| **TypeScript**      | 5.x     | Tipado estático     |
| **Zustand**         | 5.0.2   | Estado global       |
| **React Query**     | 5.64.2  | Estado asíncrono    |
| **React Hook Form** | 7.54.2  | Formularios         |
| **Lucide React**    | 0.469.0 | Iconos              |
| **Tailwind CSS**    | 3.4.1   | Estilos             |

---

## 🚀 Instrucciones de Instalación

### Requisitos

- Node.js 18.x o superior
- pnpm (recomendado) o npm

### Pasos

1. **Descomprimir el proyecto**

```bash
tar -xzf asistentes-ia-manager.tar.gz
cd asistentes-ia-manager
```

2. **Instalar dependencias**

```bash
pnpm install
# o
npm install
```

3. **Ejecutar en desarrollo**

```bash
pnpm dev
# o
npm run dev
```

4. **Abrir en navegador**

```
http://localhost:3000
```

---

## 📸 Funcionalidades Destacadas

### Vista Principal

- Listado de asistentes en tarjetas
- Información clave visible (idioma, tono, distribución de respuestas)
- Menú de opciones por asistente (Editar, Entrenar, Eliminar)
- Botón "Crear Asistente" destacado
- Estado vacío cuando no hay asistentes

### Modal de Creación/Edición

- Flujo de 2 pasos con indicador visual
- Validaciones en tiempo real
- Navegación fluida entre pasos
- Animaciones suaves
- Cierre con confirmación

### Página de Entrenamiento

- Layout de 2 columnas (editor + chat)
- Editor de reglas con guardado
- Chat simulado funcional
- Historial persistente
- Indicador de escritura
- Botón de reinicio

---

## 📝 Servicios Mock

La aplicación utiliza servicios mock que simulan una API real:

- Delays artificiales (300-500ms) para simular latencia
- Almacenamiento en memoria
- Respuestas del asistente basadas en palabras clave
- IDs autoincrementales

**Para producción**: Reemplazar los servicios en `lib/services/assistantService.ts` con llamadas reales a una API REST o GraphQL.

---

## 🎯 Puntos Fuertes del Proyecto

### Técnicos

1. **Arquitectura escalable**: Fácil agregar nuevas features
2. **Código mantenible**: Bien organizado y documentado
3. **TypeScript completo**: Tipado en toda la aplicación
4. **Testing ready**: Estructura preparada para tests
5. **Performance optimizada**: Code splitting, caché, etc.

### Funcionales

1. **UX pulida**: Atención al detalle en interacciones
2. **Validaciones robustas**: Prevención de errores
3. **Feedback constante**: Usuario siempre informado
4. **Responsive**: Funciona en todos los dispositivos
5. **Accesible**: Navegación con teclado, labels, etc.

### De Nivel Mid-Level

1. **Gestión de estado avanzada**: Zustand + React Query
2. **Custom hooks**: Encapsulación de lógica
3. **Componentes reutilizables**: Sistema de diseño básico
4. **Patrones modernos**: Hooks, composición, etc.
5. **Buenas prácticas**: Clean code, SOLID, DRY

---

## 📚 Documentación Incluida

El proyecto incluye documentación completa:

1. **README.md**: Guía completa de instalación y uso
2. **NOTAS_TECNICAS.md**: Decisiones técnicas y arquitectura
3. **Código comentado**: Donde es necesario
4. **Tipos TypeScript**: Auto-documentación

---

## 🔄 Próximos Pasos Sugeridos

Para llevar este proyecto a producción:

1. **Backend Real**: Implementar API REST o GraphQL
2. **Base de Datos**: PostgreSQL, MySQL, MongoDB, etc.
3. **Autenticación**: JWT, OAuth, etc.
4. **Testing**: Unit, integration, E2E tests
5. **CI/CD**: GitHub Actions, GitLab CI, etc.
6. **Deployment**: Vercel, AWS, etc.
7. **Monitoreo**: Sentry, LogRocket, etc.

---

## ✨ Conclusión

Este proyecto demuestra competencias sólidas de nivel mid-level en desarrollo frontend con React, incluyendo:

- Arquitectura modular y escalable
- Gestión de estado avanzada
- TypeScript completo
- Validaciones robustas
- UX/UI pulida
- Buenas prácticas de desarrollo
- Código limpio y mantenible

El proyecto está listo para ser revisado, ejecutado y extendido según las necesidades del equipo.

---

**Desarrollado como prueba técnica para posición de Frontend Developer Mid-Level**
