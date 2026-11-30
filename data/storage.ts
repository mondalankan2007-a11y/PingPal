import AsyncStorage from '@react-native-async-storage/async-storage';

import { Conversation } from '@/types';

const CONVERSATIONS_STORAGE_KEY = 'pingpal.conversations.v1';

/**
 * Loads persisted conversations from device storage.
 * Returns null on first launch (no saved data) or if storage read/parse fails.
 */
export async function loadConversations(): Promise<Conversation[] | null> {
  try {
    const raw = await AsyncStorage.getItem(CONVERSATIONS_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return null;
    }

    return parsed as Conversation[];
  } catch (error) {
    console.warn('Failed to load conversations from AsyncStorage:', error);
    return null;
  }
}

/**
 * Persists conversations to device storage.
 * Fails gracefully without throwing if storage is unavailable or full.
 */
export async function saveConversations(conversations: Conversation[]): Promise<void> {
  try {
    await AsyncStorage.setItem(
      CONVERSATIONS_STORAGE_KEY,
      JSON.stringify(conversations),
    );
  } catch (error) {
    console.warn('Failed to save conversations to AsyncStorage:', error);
  }
}
