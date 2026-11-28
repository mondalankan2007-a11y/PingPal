/**
 * Sample conversations for local development.
 *
 * Kept separate from screens so any view or hook can import and reuse them.
 */

import { Conversation, Participant } from '@/types';

export const CURRENT_USER_ID = 'me';

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 86_400_000).toISOString();

export const SAMPLE_PARTICIPANTS: Participant[] = [
  {
    id: 'user-1',
    name: 'Alice Chen',
    isOnline: true,
    lastSeen: minsAgo(1),
  },
  {
    id: 'user-2',
    name: 'Bob Torres',
    isOnline: false,
    lastSeen: minsAgo(42),
  },
  {
    id: 'user-3',
    name: 'Carol King',
    isOnline: true,
    lastSeen: minsAgo(2),
  },
  {
    id: 'user-4',
    name: 'David Kim',
    isOnline: false,
    lastSeen: hoursAgo(3),
  },
  {
    id: 'user-5',
    name: 'Elena Rostova',
    isOnline: true,
    lastSeen: minsAgo(5),
  },
  {
    id: 'user-6',
    name: 'Marcus Vance',
    isOnline: false,
    lastSeen: daysAgo(1),
  },
  {
    id: 'user-7',
    name: 'Priya Nair',
    isOnline: true,
    lastSeen: minsAgo(10),
  },
];

export const SAMPLE_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    contact: SAMPLE_PARTICIPANTS[0],
    unreadCount: 2,
    messages: [
      {
        id: 'msg-101',
        text: 'Hey! Are we still on for coffee?',
        senderId: 'user-1',
        timestamp: minsAgo(14),
        status: 'read',
      },
      {
        id: 'msg-102',
        text: 'Yes! Meet at 4pm?',
        senderId: CURRENT_USER_ID,
        timestamp: minsAgo(10),
        status: 'read',
      },
      {
        id: 'msg-103',
        text: 'Perfect, see you at Blue Bottle.',
        senderId: 'user-1',
        timestamp: minsAgo(3),
        status: 'delivered',
      },
      {
        id: 'msg-104',
        text: 'Ready to ping when you get here 🏓',
        senderId: 'user-1',
        timestamp: minsAgo(2),
        status: 'delivered',
      },
    ],
  },
  {
    id: 'conv-2',
    contact: SAMPLE_PARTICIPANTS[1],
    unreadCount: 0,
    messages: [
      {
        id: 'msg-201',
        text: 'Did you push the latest build?',
        senderId: 'user-2',
        timestamp: minsAgo(55),
        status: 'read',
      },
      {
        id: 'msg-202',
        text: 'Just merged it, Expo Go should reload cleanly.',
        senderId: CURRENT_USER_ID,
        timestamp: minsAgo(48),
        status: 'read',
      },
      {
        id: 'msg-203',
        text: 'Sounds good, talk later!',
        senderId: 'user-2',
        timestamp: minsAgo(42),
        status: 'read',
      },
    ],
  },
  {
    id: 'conv-3',
    contact: SAMPLE_PARTICIPANTS[2],
    unreadCount: 1,
    messages: [
      {
        id: 'msg-301',
        text: 'Sent over the design tokens for the chat bubbles.',
        senderId: 'user-3',
        timestamp: hoursAgo(2),
        status: 'delivered',
      },
    ],
  },
  {
    id: 'conv-4',
    contact: SAMPLE_PARTICIPANTS[3],
    unreadCount: 0,
    messages: [
      {
        id: 'msg-401',
        text: 'Can you review my PR when you have a minute?',
        senderId: 'user-4',
        timestamp: hoursAgo(5),
        status: 'read',
      },
      {
        id: 'msg-402',
        text: 'On it! Will leave comments shortly.',
        senderId: CURRENT_USER_ID,
        timestamp: hoursAgo(4),
        status: 'read',
      },
    ],
  },
  {
    id: 'conv-5',
    contact: SAMPLE_PARTICIPANTS[4],
    unreadCount: 4,
    messages: [
      {
        id: 'msg-501',
        text: 'Flight landed early!',
        senderId: 'user-5',
        timestamp: hoursAgo(6),
        status: 'delivered',
      },
      {
        id: 'msg-502',
        text: 'Grabbing bags now, dinner at 7?',
        senderId: 'user-5',
        timestamp: hoursAgo(6),
        status: 'delivered',
      },
    ],
  },
  {
    id: 'conv-6',
    contact: SAMPLE_PARTICIPANTS[5],
    unreadCount: 0,
    messages: [
      {
        id: 'msg-601',
        text: 'Thanks for helping debug that Metro cache issue.',
        senderId: CURRENT_USER_ID,
        timestamp: daysAgo(1),
        status: 'read',
      },
      {
        id: 'msg-602',
        text: 'Anytime! Let me know if it acts up again.',
        senderId: 'user-6',
        timestamp: daysAgo(1),
        status: 'read',
      },
    ],
  },
  {
    id: 'conv-7',
    contact: SAMPLE_PARTICIPANTS[6],
    unreadCount: 1,
    messages: [
      {
        id: 'msg-701',
        text: 'Happy weekend! Any plans?',
        senderId: 'user-7',
        timestamp: daysAgo(2),
        status: 'delivered',
      },
    ],
  },
];
