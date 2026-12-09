# Reglas permanentes de diseño e implementación UI/UX

## 1. Uso obligatorio de UI UX Pro Max

Siempre que una tarea implique diseñar, crear, modificar, mejorar o revisar elementos visuales, debes utilizar la skill UI UX Pro Max.

Esto incluye:
- Páginas completas.
- Componentes individuales.
- Formularios.
- Modales y diálogos.
- Dashboards.
- Tablas y listados.
- Tarjetas.
- Navegación y menús.
- Interfaces responsive.
- Sistemas de diseño.

Consulta la skill antes de comenzar la implementación y aplica sus recomendaciones.

## 2. Tecnologías

El proyecto utiliza:
- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS v4.
- Lucide React para iconografía.

## 3. Filosofía de construcción de componentes

Quiero desarrollar un sistema de componentes propio, tomando como referencia los patrones visuales y la experiencia de usuario de shadcn/ui.

IMPORTANTE: NO utilizar shadcn/ui.

Esto significa:

- No instalar shadcn/ui.
- No ejecutar comandos de su CLI.
- No importar componentes de shadcn.
- No depender de sus paquetes o implementaciones.
- No copiar componentes completos de shadcn.

En su lugar:

- Construir componentes propios con React, TypeScript y Tailwind CSS.
- Utilizar diseños similares a shadcn en cuanto a limpieza, consistencia, minimalismo y experiencia de usuario.
- Implementar componentes reutilizables.
- Separar la lógica del comportamiento y los estilos cuando sea conveniente.
- Utilizar primitivas nativas del navegador o implementar comportamientos accesibles según las necesidades del componente.

## 4. Sistema visual

Mantener una identidad visual coherente en toda la aplicación.

Priorizar:
- Diseño limpio y profesional.
- Jerarquía visual clara.
- Espaciados consistentes.
- Bordes sutiles.
- Tipografía legible.
- Estados hover, focus, active y disabled.
- Transiciones discretas.
- Diseño responsive.
- Accesibilidad.

Evitar:
- Diseños genéricos.
- Sombras excesivas.
- Gradientes innecesarios.
- Decoraciones sin propósito.
- Componentes visualmente inconsistentes.

## 5. Arquitectura

- Respetar la estructura de carpetas existente.
- Reutilizar componentes cuando sea posible.
- Evitar duplicar código.
- Mantener tipado estricto con TypeScript.
- No modificar lógica de negocio cuando la tarea sea exclusivamente visual.
- No crear abstracciones innecesarias.

## 6. Flujo de trabajo

Antes de implementar:

1. Analizar la estructura y los componentes existentes.
2. Consultar UI UX Pro Max.
3. Definir los criterios visuales.
4. Presentar un plan de implementación.
5. Esperar aprobación cuando se solicite revisión previa.
6. Implementar los componentes.
7. Verificar responsive design, accesibilidad y consistencia visual.

Estas reglas son obligatorias para todas las tareas relacionadas con diseño e implementación de interfaces.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
