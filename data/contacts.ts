/**
 * Separate mock contacts dataset for starting new chats.
 *
 * Includes both contacts who already have conversations in seed data
 * and new contacts without an existing conversation.
 */

import { SAMPLE_PARTICIPANTS } from '@/data/seed';
import { Participant } from '@/types';

export const MOCK_CONTACTS: Participant[] = [
  ...SAMPLE_PARTICIPANTS,
  {
    id: 'user-8',
    name: 'Liam O\'Connor',
    isOnline: true,
    lastSeen: new Date().toISOString(),
  },
  {
    id: 'user-9',
    name: 'Maya Patel',
    isOnline: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: 'user-10',
    name: 'Noah Takahashi',
    isOnline: true,
    lastSeen: new Date().toISOString(),
  },
];
