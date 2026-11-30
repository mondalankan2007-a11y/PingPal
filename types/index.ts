/**
 * PingPal shared TypeScript types.
 *
 * Keep domain types here so every screen and component imports from one place.
 */

// ─── Participants ─────────────────────────────────────────────────────────────

export interface Participant {
  id: string;
  name: string;
  avatarUrl?: string;
  isOnline?: boolean;
  /** ISO-8601 timestamp of last seen */
  lastSeen?: string;
}

// ─── Messages ─────────────────────────────────────────────────────────────────

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface Message {
  id: string;
  text: string;
  /** Participant ID (or 'me' for the current user) */
  senderId: string;
  /** ISO-8601 timestamp */
  timestamp: string;
  status?: MessageStatus;
}

// ─── Conversations ────────────────────────────────────────────────────────────

export interface Conversation {
  id: string;
  contact: Participant;
  messages: Message[];
  unreadCount: number;
}

// ─── User Profile ─────────────────────────────────────────────────────────────

export interface UserProfile {
  displayName: string;
  statusMessage: string;
}
