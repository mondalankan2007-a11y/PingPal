import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSize, Spacing } from '@/constants/Theme';
import { useConversations } from '@/context/ConversationsContext';
import { MOCK_CONTACTS } from '@/data/contacts';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Participant } from '@/types';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ContactsScreen() {
  const router = useRouter();
  const { startConversationWithContact } = useConversations();

  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];
  const dividerColor = colorScheme === 'dark' ? '#242729' : '#ECEEEF';
  const pressedBg = colorScheme === 'dark' ? '#1F2325' : '#F4F6F7';

  const handleSelectContact = (contact: Participant) => {
    const conversationId = startConversationWithContact(contact);
    router.replace({ pathname: '/chat/[id]', params: { id: conversationId } });
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'bottom', 'left', 'right']}>
      <View style={[styles.header, { borderBottomColor: dividerColor }]}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back to chats">
          <Text style={[styles.backText, { color: palette.tint }]}>‹ Back</Text>
        </Pressable>

        <Text style={[styles.headerTitle, { color: palette.text }]}>New Chat</Text>

        <View style={styles.headerSpacer} />
      </View>

      <FlatList
        data={MOCK_CONTACTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleSelectContact(item)}
            style={({ pressed }) => [
              styles.row,
              { backgroundColor: pressed ? pressedBg : palette.background },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Start chat with ${item.name}`}>
            <View style={styles.avatarWrapper}>
              <View style={[styles.avatar, { backgroundColor: palette.tint }]}>
                <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
              </View>
              {item.isOnline ? (
                <View
                  style={[
                    styles.onlineDot,
                    { borderColor: palette.background, backgroundColor: '#25D366' },
                  ]}
                />
              ) : null}
            </View>

            <View style={styles.contactInfo}>
              <Text style={[styles.contactName, { color: palette.text }]}>
                {item.name}
              </Text>
              <Text style={[styles.contactStatus, { color: palette.icon }]}>
                {item.isOnline ? 'Online' : 'Tap to message'}
              </Text>
            </View>
          </Pressable>
        )}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: dividerColor }]} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
  backButton: {
    minWidth: 64,
    paddingVertical: 4,
  },
  backText: {
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  headerSpacer: {
    minWidth: 64,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    minHeight: 68,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
  },
  contactInfo: {
    flex: 1,
    gap: 2,
  },
  contactName: {
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  contactStatus: {
    fontSize: FontSize.xs,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 78,
  },
});
