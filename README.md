# Kitty Tasks

Gestor de tareas web con retroalimentación visual y sonora: completar tareas hace avanzar una barra de progreso, cambia el estado del personaje y registra los días completados en un calendario de constancia.

**Demo en vivo:** [kitty-todo-app.vercel.app](https://kitty-todo-app.vercel.app)

![Captura de kitty-todo-app](https://s0.wp.com/mshots/v1/https%3A%2F%2Fkitty-todo-app.vercel.app?w=1200)

## Funcionalidades

- Crear, completar y eliminar tareas.
- Barra de progreso diario y registro de días con el 100 % completado.
- Persistencia local de tareas y calendario.
- Ambiente sonoro opcional con efectos al agregar y completar tareas.
- Interfaz pixel art con estados animados según el avance.

## Tecnologías

React · Vite · CSS · Web Audio / HTMLAudioElement · localStorage

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Aprendizajes

- Estado y efectos en React, incluyendo persistencia con localStorage.
- Diseño de retroalimentación (feedback) visual y sonora para reforzar hábitos.
- Manejo de audio en el navegador y sus restricciones de reproducción.
