# Sistema de Gestión de Asistentes IA - Funnelhot

Aplicación web desarrollada con **Next.js 16**, **TypeScript**, **Zustand** y **React Query** para la gestión completa de asistentes de inteligencia artificial orientados a automatizar interacciones con leads.

> **Nota personal**: Este es mi primer proyecto usando Zustand (nunca lo había usado antes de esta prueba). Me apoyé en la documentación oficial, tutoriales y herramientas de IA para aprender a implementarlo correctamente y hacer el código más profesional y mantenible.

## 📋 Características Principales

### ✅ Funcionalidades Implementadas

- **CRUD Completo de Asistentes**
  - Crear nuevos asistentes con configuración personalizada
  - Listar todos los asistentes con información detallada
  - Editar asistentes existentes
  - Eliminar asistentes con confirmación

- **Modal de Creación/Edición en 2 Pasos**
  - **Paso 1**: Datos básicos (nombre, idioma, tono/personalidad)
  - **Paso 2**: Configuración avanzada (distribución de respuestas, audio)
  - Validaciones en tiempo real con React Hook Form
  - Navegación entre pasos con validación

- **Página de Entrenamiento**
  - Editor de instrucciones/reglas para el asistente
  - Chat simulado en tiempo real
  - Historial de conversación persistente por asistente
  - Indicador de "escribiendo..." durante respuestas
  - Botón para reiniciar conversación

- **Gestión de Estado Global**
  - Zustand para estado de la aplicación
  - React Query para operaciones asíncronas y caché
  - Persistencia de historial de chat por asistente

- **Diseño Profesional y Responsive**
  - Interfaz limpia y moderna
  - Componentes reutilizables
  - Diseño adaptable a diferentes dispositivos
  - Sistema de notificaciones (toasts)

## 🛠️ Tecnologías Utilizadas

| Tecnología          | Versión | Propósito                          |
| ------------------- | ------- | ---------------------------------- |
| **Next.js**         | 16.1.2  | Framework React con SSR y routing  |
| **React**           | 19.0.0  | Librería UI                        |
| **TypeScript**      | 5.x     | Tipado estático                    |
| **Zustand**         | 5.0.2   | Gestión de estado global           |
| **React Query**     | 5.64.2  | Manejo de estado asíncrono y caché |
| **React Hook Form** | 7.54.2  | Manejo de formularios              |
| **Lucide React**    | 0.469.0 | Iconos                             |
| **Tailwind CSS**    | 3.4.1   | Estilos                            |

## 📁 Estructura del Proyecto

```
asistentes-ia-manager/
├── app/
│   ├── assistant/
│   │   └── [id]/
│   │       └── page.tsx          # Página de entrenamiento
│   ├── layout.tsx                # Layout principal
│   ├── page.tsx                  # Página principal (listado)
│   └── globals.css               # Estilos globales
├── components/
│   ├── assistant/
│   │   ├── AssistantCard.tsx     # Tarjeta de asistente
│   │   ├── AssistantModal.tsx    # Modal crear/editar
│   │   └── EmptyState.tsx        # Estado vacío
│   ├── providers/
│   │   └── QueryProvider.tsx     # Provider de React Query
│   └── ui/
│       ├── Button.tsx            # Botón reutilizable
│       ├── ConfirmDialog.tsx     # Diálogo de confirmación
│       ├── Input.tsx             # Input reutilizable
│       ├── LoadingSpinner.tsx    # Spinner de carga
│       ├── Modal.tsx             # Modal base
│       ├── Select.tsx            # Select reutilizable
│       └── Toast.tsx             # Sistema de notificaciones
├── lib/
│   ├── hooks/
│   │   └── useAssistantQueries.ts # Hooks de React Query
│   ├── services/
│   │   └── assistantService.ts    # Servicios mock
│   ├── store/
│   │   └── useAssistantStore.ts   # Store de Zustand
│   └── types/
│       └── assistant.ts           # Tipos TypeScript
└── package.json
```

## 🚀 Instalación y Ejecución

### Requisitos Previos

- Node.js 18.x o superior
- pnpm (recomendado) o npm

### Pasos de Instalación

1. **Clonar o descargar el proyecto**

```bash
cd asistentes-ia-manager
```

2. **Instalar dependencias**

```bash
pnpm install
# o
npm install
```

3. **Ejecutar en modo desarrollo**

```bash
pnpm dev
# o
npm run dev
```

4. **Abrir en el navegador**

```
http://localhost:3000
```

### Comandos Disponibles

```bash
# Desarrollo
pnpm dev

# Build de producción
pnpm build

# Ejecutar build de producción
pnpm start

# Linter
pnpm lint
```

## 💡 Guía de Uso

### 1. Crear un Asistente

1. Haz clic en el botón **"Crear Asistente"** en la esquina superior derecha
2. **Paso 1**: Completa los datos básicos
   - Nombre del asistente
   - Idioma (Español, Inglés, Portugués)
   - Tono/Personalidad (Formal, Casual, Profesional, Amigable)
3. **Paso 2**: Configura las opciones avanzadas
   - Distribución de longitud de respuestas (cortas, medias, largas)
   - Habilitar/deshabilitar audio
4. Haz clic en **"Crear"**

### 2. Editar un Asistente

1. En la tarjeta del asistente, haz clic en el menú de opciones (⋮)
2. Selecciona **"Editar"**
3. Modifica los campos deseados
4. Guarda los cambios

### 3. Entrenar un Asistente

1. En la tarjeta del asistente, haz clic en el menú de opciones (⋮)
2. Selecciona **"Entrenar"**
3. En la sección izquierda, escribe las instrucciones/reglas
4. Haz clic en **"Guardar Entrenamiento"**
5. En la sección derecha, prueba el chat simulado
   - Escribe mensajes
   - Observa las respuestas del asistente
   - Reinicia la conversación si es necesario

### 4. Eliminar un Asistente

1. En la tarjeta del asistente, haz clic en el menú de opciones (⋮)
2. Selecciona **"Eliminar"**
3. Confirma la eliminación en el diálogo

## 🎨 Aspectos Destacados de Nivel Mid-Level

### Arquitectura y Patrones

- **Separación de responsabilidades**: Componentes UI, lógica de negocio y servicios separados
- **Custom Hooks**: Encapsulación de lógica compleja (useAssistantQueries, useToast)
- **Componentes reutilizables**: Sistema de componentes UI base
- **Tipado fuerte**: TypeScript en toda la aplicación

### Gestión de Estado

- **Zustand**: Estado global ligero y eficiente
- **React Query**: Caché automático, revalidación y optimistic updates
- **Persistencia**: Historial de chat mantenido por asistente

### Experiencia de Usuario

- **Validaciones en tiempo real**: Feedback inmediato en formularios
- **Loading states**: Indicadores de carga en operaciones asíncronas
- **Optimistic UI**: Actualizaciones instantáneas antes de confirmación del servidor
- **Notificaciones**: Sistema de toasts para feedback de acciones
- **Confirmaciones**: Diálogos para acciones destructivas

### Buenas Prácticas

- **Código limpio y mantenible**
- **Componentes pequeños y enfocados**
- **Nomenclatura consistente**
- **Comentarios donde es necesario**
- **Manejo de errores robusto**

## 🔄 Servicios Mock

La aplicación utiliza servicios mock (`assistantService.ts`) que simulan llamadas a una API real:

- Delays artificiales para simular latencia de red
- Respuestas simuladas del asistente basadas en palabras clave
- Almacenamiento en memoria (localStorage podría agregarse)

**Para producción**: Reemplazar los servicios mock con llamadas reales a una API REST o GraphQL.

## 📝 Notas de Implementación

### Validaciones Implementadas

- **Nombre**: Requerido, mínimo 3 caracteres
- **Idioma**: Requerido
- **Tono**: Requerido
- **Distribución de respuestas**: Debe sumar 100%

### Mejoras Futuras Sugeridas

- [ ] Integración con API real
- [ ] Persistencia en base de datos
- [ ] Autenticación y autorización
- [ ] Tests unitarios y de integración
- [ ] Internacionalización (i18n)
- [ ] Exportar/importar configuraciones
- [ ] Analytics y métricas
- [ ] Modo oscuro
- [ ] Búsqueda y filtros avanzados

## 👨‍💻 Mi Proceso de Desarrollo

Este proyecto fue desarrollado como prueba técnica para Funnelhot. Quiero ser transparente sobre cómo lo abordé:

### 🎯 Tecnologías Nuevas para Mí

**Zustand**: Primera vez que lo uso. Elegí aprenderlo para esta prueba porque:

- Vi que era más simple que Redux (que sí he usado)
- La documentación oficial es clara y directa
- Solo necesitaba manejar el historial del chat, no requería algo tan robusto como Redux

**Proceso de aprendizaje**:

1. Leí la documentación oficial de Zustand
2. Vi ejemplos de uso en proyectos similares
3. Me apoyé en IA (ChatGPT/Copilot) para entender patrones específicos
4. Iteré varias veces hasta que el código funcionara como esperaba

### 🤖 Uso de IA como Herramienta

Usé herramientas de IA (GitHub Copilot, ChatGPT) como apoyo durante el desarrollo, similar a cómo uso Stack Overflow o la documentación:

**Para qué la usé:**

- Entender conceptos nuevos de Zustand
- Acelerar la escritura de código boilerplate (tipos TypeScript, componentes base)
- Mejorar la estructura del código y hacerlo más mantenible
- Revisar mejores prácticas de React Query (optimistic updates, invalidación de caché)
- Generar ideas para el diseño de componentes reutilizables

**Lo que hice yo:**

- Toda la arquitectura del proyecto y decisiones técnicas
- Entender cada línea de código (puedo explicar todo lo que hace)
- Adaptar y modificar el código generado para que se ajustara a mis necesidades
- Implementar la lógica de negocio específica del proyecto
- Debugging y resolución de problemas
- Decisiones de UX/UI (paleta de colores, espaciados, flujos)

**Mi filosofía**: Las herramientas de IA son como tener un compañero de trabajo senior que te ayuda a escribir código más rápido y profesional. Pero al final del día, yo soy responsable de entender y poder defender cada decisión técnica que tomé.

### 📚 Competencias Demostradas

- **React y Next.js**: App Router, rutas dinámicas, client components
- **TypeScript**: Tipado completo, interfaces, tipos genéricos
- **Gestión de estado**:
  - Zustand (primera vez - para historial de chat)
  - React Query (para operaciones asíncronas y caché)
- **Formularios**: React Hook Form con validaciones custom
- **Diseño**: Componentes reutilizables con Tailwind CSS
- **UX/UI**: Loading states, optimistic updates, notificaciones
- **Arquitectura**: Separación de responsabilidades, código limpio

### ⏱️ Tiempo de Desarrollo

Aproximadamente **12-14 horas** distribuidas en 3 días:

- **Día 1 (4h)**: Setup del proyecto, estructura de carpetas, componentes base
- **Día 2 (5h)**: Implementación de CRUD, aprendizaje de Zustand, modal de 2 pasos
- **Día 3 (4h)**: Página de entrenamiento, chat simulado, pulido de UI, documentación

### 🎓 Lo que Aprendí

- **Zustand**: Me gustó mucho su simplicidad comparado con Redux. Definitivamente lo usaría en proyectos futuros pequeños/medianos
- **Optimistic Updates**: Entendí mejor cómo mejorar la UX con React Query
- **Validaciones avanzadas**: Nunca había validado que una suma de campos fuera exactamente 100%
- **Routing dinámico**: Profundicé en el App Router de Next.js 13+

### 🔍 Áreas de Mejora Identificadas

Si tuviera más tiempo, agregaría:

- Tests unitarios y de integración (Jest + React Testing Library)
- Persistencia real (LocalStorage o backend con API)
- Accesibilidad mejorada (ARIA labels, navegación por teclado)
- Storybook para documentar componentes
- Validaciones más robustas (esquema con Zod)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando Next.js y React**
