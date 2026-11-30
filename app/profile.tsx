import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSize, Spacing } from '@/constants/Theme';
import { useProfile } from '@/context/ProfileContext';
import { useColorScheme } from '@/hooks/useColorScheme';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useProfile();

  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];
  const dividerColor = colorScheme === 'dark' ? '#242729' : '#ECEEEF';
  const inputBg = colorScheme === 'dark' ? '#1F2325' : '#F4F6F7';

  const [name, setName] = useState(profile.displayName);
  const [status, setStatus] = useState(profile.statusMessage);

  useEffect(() => {
    setName(profile.displayName);
    setStatus(profile.statusMessage);
  }, [profile]);

  const handleSave = () => {
    const trimmedName = name.trim() || profile.displayName;
    updateProfile({
      displayName: trimmedName,
      statusMessage: status.trim(),
    });
    router.back();
  };

  const hasChanges =
    name.trim() !== profile.displayName ||
    status.trim() !== profile.statusMessage;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.header, { borderBottomColor: dividerColor }]}>
          <Pressable
            onPress={() => router.back()}
            style={styles.headerAction}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Back to chats">
            <Text style={[styles.headerActionText, { color: palette.tint }]}>
              Cancel
            </Text>
          </Pressable>

          <Text style={[styles.headerTitle, { color: palette.text }]}>Profile</Text>

          <Pressable
            onPress={handleSave}
            disabled={!hasChanges}
            style={styles.headerAction}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Save profile">
            <Text
              style={[
                styles.headerActionText,
                {
                  color: hasChanges ? palette.tint : palette.icon,
                  fontWeight: '700',
                },
              ]}>
              Save
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.body}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.avatarSection}>
            <View style={[styles.avatar, { backgroundColor: palette.tint }]}>
              <Text style={styles.avatarText}>{getInitials(name)}</Text>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: palette.icon }]}>Display Name</Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: inputBg, color: palette.text },
              ]}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={palette.icon}
              maxLength={40}
              returnKeyType="next"
              accessibilityLabel="Display name"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: palette.icon }]}>Status</Text>
            <TextInput
              style={[
                styles.input,
                styles.inputMultiline,
                { backgroundColor: inputBg, color: palette.text },
              ]}
              value={status}
              onChangeText={setStatus}
              placeholder="What's on your mind?"
              placeholderTextColor={palette.icon}
              maxLength={140}
              multiline
              returnKeyType="done"
              blurOnSubmit
              accessibilityLabel="Status message"
            />
            <Text style={[styles.charCount, { color: palette.icon }]}>
              {status.length}/140
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerAction: {
    minWidth: 60,
    paddingVertical: 4,
  },
  headerActionText: {
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  body: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: 1,
  },
  fieldGroup: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    marginLeft: 4,
  },
  input: {
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: FontSize.xs,
    textAlign: 'right',
    marginRight: 4,
  },
});
