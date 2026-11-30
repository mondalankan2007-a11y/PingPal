import AsyncStorage from '@react-native-async-storage/async-storage';

import { UserProfile } from '@/types';

const PROFILE_STORAGE_KEY = 'pingpal.profile.v1';

export const DEFAULT_PROFILE: UserProfile = {
  displayName: 'You',
  statusMessage: 'Hey there! I am using PingPal 🏓',
};

export async function loadProfile(): Promise<UserProfile> {
  try {
    const raw = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROFILE;
    }
    const parsed = JSON.parse(raw);
    return {
      displayName: parsed.displayName ?? DEFAULT_PROFILE.displayName,
      statusMessage: parsed.statusMessage ?? DEFAULT_PROFILE.statusMessage,
    };
  } catch (error) {
    console.warn('Failed to load profile from AsyncStorage:', error);
    return DEFAULT_PROFILE;
  }
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.warn('Failed to save profile to AsyncStorage:', error);
  }
}
