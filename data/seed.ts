/**
 * Seed data for local development.
 *
 * Replace with real API / socket data when the backend is wired up.
 */

import { Contact, Conversation, Message } from '@/types';

export const SEED_CONTACTS: Contact[] = [
  {
    id: 'user-1',
    name: 'Alice Chen',
    isOnline: true,
    lastSeen: new Date().toISOString(),
  },
  {
    id: 'user-2',
    name: 'Bob Torres',
    isOnline: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: 'user-3',
    name: 'Carol King',
    isOnline: true,
    lastSeen: new Date().toISOString(),
  },
];

export const SEED_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    participantIds: ['me', 'user-1'],
    lastMessage: { text: 'Hey, ready to ping? 🏓', createdAt: new Date().toISOString() },
    unreadCount: 2,
  },
  {
    id: 'conv-2',
    participantIds: ['me', 'user-2'],
    lastMessage: { text: 'Sounds good, talk later!', createdAt: new Date(Date.now() - 3600_000).toISOString() },
    unreadCount: 0,
  },
];

export const SEED_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderId: 'user-1',
    text: 'Hey, ready to ping? 🏓',
    createdAt: new Date().toISOString(),
    status: 'delivered',
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderId: 'me',
    text: 'Always! What\'s up?',
    createdAt: new Date(Date.now() - 60_000).toISOString(),
    status: 'read',
  },
];
