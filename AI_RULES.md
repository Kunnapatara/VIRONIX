# AI Development Rules & Tech Stack

## Tech Stack
*   **Frontend**: React (TypeScript) with **Wouter** for lightweight routing.
*   **Styling**: **Tailwind CSS** implementing a custom **Neo-Brutalist** design system (hard shadows, thick borders, vibrant colors).
*   **State Management**: **TanStack Query (React Query)** for all server-state, caching, and polling.
*   **Backend**: **Express.js** (Node.js) handling API requests and background processing.
*   **Database**: **PostgreSQL** with **Drizzle ORM** for type-safe schema management.
*   **Validation**: **Zod** for end-to-end type safety (shared schemas between client and server).
*   **Animations**: **Framer Motion** for bouncy, high-energy UI interactions.
*   **Video Engine**: **FFmpeg** (spawned process) for rendering MP4 content with dynamic text overlays.
*   **Icons**: **Lucide React** for all UI iconography.

## Library & Architecture Rules

### 1. UI & Styling
*   **Neo-Brutalist First**: Always use the custom utility classes (`brutal-border`, `brutal-shadow`, `brutal-shadow-sm`) defined in `index.css`.
*   **Components**: Use `BrutalComponents.tsx` for standard buttons, cards, and badges. Only use Shadcn UI for complex primitives (Dialogs, Selects, etc.) and wrap them in brutalist styling.
*   **Colors**: Stick to the CSS variables defined in `:root` (Primary Orange, Secondary Cyan, Muted Yellow, Accent Pink).

### 2. Data Fetching
*   **Hooks Only**: Never call `fetch` directly in components. Use or create hooks in `client/src/hooks/` that utilize `useQuery` or `useMutation`.
*   **Polling**: Use a `refetchInterval` of 3000ms for dashboard stats and queue updates to maintain a "live" feel.

### 3. Type Safety & API
*   **Shared Schema**: All API routes, request bodies, and response shapes MUST be defined in `shared/routes.ts` using Zod.
*   **Database**: Always update `shared/schema.ts` first when changing data models, then run `npm run db:push`.

### 4. Video Pipeline
*   **Logic Separation**: Keep psychological script generation in `server/script_generator_v2.ts` and viral scoring logic in `server/viral_ai_brain.ts`.
*   **Rendering**: FFmpeg commands should remain in `server/video_renderer.ts`. Ensure all rendered files are stored in the `output/` directory.

### 5. Icons
*   **Lucide Only**: Do not install other icon libraries. Use `lucide-react` for everything.