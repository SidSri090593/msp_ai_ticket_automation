# Repository Guidelines

## Project Structure & Module Organization

This repository contains a React, TypeScript, Tailwind CSS, React Router, and Express prototype for an AI-powered MSP ticketing assistant embedded into an Automatey Manage-style PSA. Keep the root focused on project metadata and place implementation files in predictable directories:

- `src/pages/` contains route-level pages such as the service board and ticket detail view.
- `src/components/` contains reusable React UI components.
- `src/services/` contains frontend API clients.
- `server/index.js` contains the Express backend, in-memory ticket data, company data, and mock AI analyzer.
- `src/types/ticket.ts` defines ticket and analysis types.
- `README.md` documents local usage and the current API surface.
- Add `tests/` when automated coverage is introduced.

## Build, Test, and Development Commands

- `npm install` - install project dependencies.
- `npm run dev` - start the Express API on `4000` and Vite frontend, usually at `http://localhost:3000`.
- `npm run dev:api` - start only the backend.
- `npm run dev:web` - start only the frontend.
- `npm run build` - run TypeScript checks and create a production build.
- `npm run preview` - preview the production build locally.

## Coding Style & Naming Conventions

Use TypeScript with 2-space indentation, semicolons, and descriptive camelCase names for variables and functions. Use PascalCase for React components, such as `AIAssistantPanel`, and keep component files in `src/components/`. Keep route-level data loading in `src/pages/` and backend behavior in `server/index.js`.

## Testing Guidelines

No automated test framework is configured yet. For now, verify changes with `npm run build` and browser checks against the Vite dev server.

When tests are added, place them under `tests/` or alongside components as `*.test.tsx`. Cover ticket switching, analysis loading/error states, note insertion, copy behavior, and mock analyzer category detection.

## Commit & Pull Request Guidelines

No Git history is available in this workspace, so no repository-specific commit convention was detected. Use concise, imperative commit subjects, for example `Add AI recommendation card` or `Handle analyzer error state`.

Pull requests should include a short summary, test results, linked issues when relevant, and screenshots or recordings for visible UI changes. Keep PRs focused; separate unrelated refactors from behavior changes.

## Agent-Specific Instructions

Before editing, inspect the current tree and preserve user changes. Do not add external dependencies unless they materially improve the MVP. Keep the backend API contract stable so future OpenAI, Azure OpenAI, or Claude integrations can replace the mock analyzer without rewriting the UI.
