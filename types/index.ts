/**
 * PingPal shared TypeScript types.
 *
 * Keep domain types here so every screen and component imports from one place.
 */

// ─── Contacts / Users ────────────────────────────────────────────────────────

export interface Contact {
  id: string;
  name: string;
  avatarUrl?: string;
  /** ISO-8601 timestamp of last seen */
  lastSeen?: string;
  isOnline?: boolean;
}

// ─── Messages ─────────────────────────────────────────────────────────────────

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  /** ISO-8601 timestamp */
  createdAt: string;
  status: MessageStatus;
}

// ─── Conversations ────────────────────────────────────────────────────────────

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessage?: Pick<Message, 'text' | 'createdAt'>;
  unreadCount: number;
}
