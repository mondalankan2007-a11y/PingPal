import React, { createContext, useCallback, useContext, useState } from 'react';

import { CURRENT_USER_ID, SAMPLE_CONVERSATIONS } from '@/data/seed';
import { Conversation, Message, Participant } from '@/types';

interface ConversationsContextValue {
  conversations: Conversation[];
  getConversation: (id: string) => Conversation | undefined;
  sendMessage: (conversationId: string, text: string) => boolean;
  startConversationWithContact: (contact: Participant) => string;
}

const ConversationsContext = createContext<ConversationsContextValue | null>(null);

export function ConversationsProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(SAMPLE_CONVERSATIONS);

  const getConversation = useCallback(
    (id: string) => conversations.find((c) => c.id === id),
    [conversations],
  );

  const sendMessage = useCallback((conversationId: string, rawText: string): boolean => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      return false;
    }

    const newMessage: Message = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed,
      senderId: CURRENT_USER_ID,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, newMessage] }
          : conv,
      ),
    );

    return true;
  }, []);

  const startConversationWithContact = useCallback(
    (contact: Participant): string => {
      const existing = conversations.find((c) => c.contact.id === contact.id);
      if (existing) {
        return existing.id;
      }

      const newConversation: Conversation = {
        id: `conv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        contact,
        messages: [],
        unreadCount: 0,
      };

      setConversations((prev) => [newConversation, ...prev]);
      return newConversation.id;
    },
    [conversations],
  );

  return (
    <ConversationsContext.Provider
      value={{
        conversations,
        getConversation,
        sendMessage,
        startConversationWithContact,
      }}>
      {children}
    </ConversationsContext.Provider>
  );
}

export function useConversations(): ConversationsContextValue {
  const ctx = useContext(ConversationsContext);
  if (!ctx) {
    throw new Error('useConversations must be used within a ConversationsProvider');
  }
  return ctx;
}
