# AI Ticketing Assistant

A React, TypeScript, Tailwind CSS, React Router, and Express prototype for an AI-powered MSP ticketing assistant branded as Automatey Manage.

The app displays a routed service board at `/service-board` and ticket details at `/tickets/:ticketId`. The backend owns tickets, company profiles, note insertion, and mock AI analysis, so it can later be replaced with OpenAI, Azure OpenAI, Claude, or another LLM.

## File Structure

```text
src/
  pages/
    ServiceBoardPage.tsx
    TicketDetailPage.tsx
  components/
    AIAssistantPanel.tsx
    AIRecommendationCard.tsx
    ActivityLog.tsx
    CopyButton.tsx
    TicketDescription.tsx
    TicketDetailsPanel.tsx
    TicketHeader.tsx
    TicketPage.tsx
  services/apiClient.ts
  services/ticketApi.ts
  types/ticket.ts
  App.tsx
  main.tsx
  styles.css
server/
  index.js
```

## Install and Run

```powershell
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:3000
```

## Available Scripts

- `npm run dev` - start the Express API and Vite frontend together.
- `npm run dev:api` - start the backend only on `http://localhost:4000`.
- `npm run dev:web` - start the frontend only, with `/api` proxied to port `4000`.
- `npm run build` - type-check and create a production build.
- `npm run preview` - preview the production build locally.

## Current Features

- Automatey Manage-style service ticket layout.
- Page routing with `/service-board` and `/tickets/:ticketId`.
- Backend API for tickets, companies, ticket notes, and analysis.
- Ticket summary, company, contact, priority, status, board, type, subtype, item, description, notes, attachments, and timeline.
- AI recommendation panel with category, intent, summary, solution, troubleshooting steps, questions, escalation path, confidence score, and suggested ticket note.
- Loading and error states for analysis.
- Copy suggested note, regenerate analysis, mark useful/not useful, and insert suggested note into internal notes.

## Future Integration

Replace the mock analyzer in `server/index.js` with a real LLM integration. Keep the API response contract returning `TicketAnalysis` so UI components do not need to change.
