import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ConversationRow } from '@/components/ConversationRow';
import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSize, Spacing } from '@/constants/Theme';
import { useConversations } from '@/context/ConversationsContext';
import { useProfile } from '@/context/ProfileContext';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function ChatsScreen() {
  const router = useRouter();
  const { conversations } = useConversations();
  const { profile } = useProfile();
  const [searchQuery, setSearchQuery] = useState('');

  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];
  const dividerColor = colorScheme === 'dark' ? '#242729' : '#ECEEEF';
  const inputBg = colorScheme === 'dark' ? '#1F2325' : '#F4F6F7';

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return conversations;
    }

    return conversations.filter((conv) => {
      if (conv.contact.name.toLowerCase().includes(query)) {
        return true;
      }
      return conv.messages.some((msg) =>
        msg.text.toLowerCase().includes(query),
      );
    });
  }, [conversations, searchQuery]);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'left', 'right']}>
      <View style={[styles.header, { borderBottomColor: dividerColor }]}>
        <View style={styles.titleRow}>
          <Pressable
            onPress={() => router.push('/profile')}
            style={[styles.profileButton, { backgroundColor: palette.tint }]}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel="Open profile">
            <Text style={styles.profileButtonText}>
              {profile.displayName
                .trim()
                .split(/\s+/)
                .map((w) => w[0])
                .slice(0, 2)
                .join('')
                .toUpperCase() || '?'}
            </Text>
          </Pressable>
          <Text style={[styles.title, { color: palette.text }]}>
            PingPal — Simple Chat
          </Text>
          <Pressable
            onPress={() => router.push('/contacts')}
            style={[styles.newChatButton, { backgroundColor: palette.tint }]}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="New chat">
            <Text style={styles.newChatText}>New chat</Text>
          </Pressable>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: inputBg }]}>
          <TextInput
            style={[styles.searchInput, { color: palette.text }]}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search chats or messages..."
            placeholderTextColor={palette.icon}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Search conversations"
          />
          {searchQuery.length > 0 ? (
            <Pressable
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={[styles.clearText, { color: palette.icon }]}>✕</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <FlatList
        data={filteredConversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ConversationRow
            conversation={item}
            onPress={() =>
              router.push({ pathname: '/chat/[id]', params: { id: item.id } })
            }
          />
        )}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: dividerColor }]} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: palette.icon }]}>
              No matching chats were found.
            </Text>
          </View>
        }
        contentContainerStyle={
          filteredConversations.length === 0
            ? styles.emptyListContent
            : styles.listContent
        }
        keyboardShouldPersistTaps="handled"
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
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  profileButton: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    flex: 1,
    fontSize: FontSize.xl,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  newChatButton: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
  },
  newChatText: {
    color: '#FFFFFF',
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    minHeight: 40,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },
  clearButton: {
    paddingLeft: Spacing.sm,
    paddingVertical: 4,
  },
  clearText: {
    fontSize: 15,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  emptyText: {
    fontSize: FontSize.md,
    textAlign: 'center',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 84,
  },
});
