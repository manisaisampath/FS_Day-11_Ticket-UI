export const TICKET_STATUSES = ['Open', 'InProgress', 'Closed'] as const
export const TICKET_PRIORITIES = ['Low', 'Medium', 'High'] as const
export type TicketStatus = (typeof TICKET_STATUSES)[number]
export type TicketPriority = (typeof TICKET_PRIORITIES)[number]
export interface User { id: number; name: string; email: string }
export interface Ticket { id: number; title: string; description: string; status: TicketStatus; priority: TicketPriority; user_id: number }
export interface TicketCreateInput { title: string; description: string; priority: TicketPriority; user_id: number }
export interface TicketUpdateInput { title?: string | null; description?: string | null; status?: TicketStatus | null; priority?: TicketPriority | null }
export interface Comment { id: number; ticket_id: number; user_id: number; content: string }
export interface CommentCreateInput { user_id: number; content: string }
