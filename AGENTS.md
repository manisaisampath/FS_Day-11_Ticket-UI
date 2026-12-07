# Project Rules – Ticket Management UI

## Technology

- Use React with TypeScript.
- Use functional components and React hooks.
- Use CSS for styling.
- Connect to the existing Day 10 FastAPI Ticket API.

## Component Organization

- Ticket-related components must be inside `src/components/tickets/`.
- Reusable components must be inside `src/components/common/`.
- Keep components small and reusable.
- Use typed props.

## API Separation

- API calls must be inside `src/services/ticketApi.ts`.
- Keep API logic separate from UI components.
- Use `fetch` for API requests.
- Handle loading and error states.
- Validate API responses.
- Do not hardcode ticket data when the backend is available.

## Accessibility

- Use semantic HTML.
- Associate labels with form inputs.
- Ensure keyboard navigation.
- Provide visible focus indicators.
- Do not use color alone to communicate ticket status.

## Code Quality

- Avoid unnecessary dependencies.
- Keep TypeScript types explicit.
- Use clear variable and function names.
- Do not modify the backend project.
