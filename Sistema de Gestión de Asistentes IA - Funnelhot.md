# Sistema de Gestión de Asistentes IA - Funnelhot

Aplicación web desarrollada con **Next.js 15**, **TypeScript**, **Zustand** y **React Query** para la gestión completa de asistentes de inteligencia artificial orientados a automatizar interacciones con leads.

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

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Next.js** | 16.1.2 | Framework React con SSR y routing |
| **React** | 19.0.0 | Librería UI |
| **TypeScript** | 5.x | Tipado estático |
| **Zustand** | 5.0.2 | Gestión de estado global |
| **React Query** | 5.64.2 | Manejo de estado asíncrono y caché |
| **React Hook Form** | 7.54.2 | Manejo de formularios |
| **Lucide React** | 0.469.0 | Iconos |
| **Tailwind CSS** | 3.4.1 | Estilos |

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

## 👨‍💻 Desarrollo

Este proyecto fue desarrollado como prueba técnica para demostrar competencias de nivel mid-level en:

- React y Next.js
- TypeScript
- Gestión de estado (Zustand, React Query)
- Formularios y validaciones
- Diseño de componentes
- UX/UI
- Arquitectura de aplicaciones frontend

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando Next.js y React**
