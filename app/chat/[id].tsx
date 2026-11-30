import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSize, Spacing } from '@/constants/Theme';
import { useConversations } from '@/context/ConversationsContext';
import { CURRENT_USER_ID } from '@/data/seed';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Message } from '@/types';

function formatMessageTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function ConversationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const { getConversation, sendMessage } = useConversations();
  const conversation = id ? getConversation(id) : undefined;

  const [draft, setDraft] = useState('');
  const flatListRef = useRef<FlatList<Message>>(null);

  const dividerColor = colorScheme === 'dark' ? '#242729' : '#ECEEEF';
  const incomingBubbleBg = colorScheme === 'dark' ? '#242729' : '#F1F3F5';
  const inputBg = colorScheme === 'dark' ? '#1F2325' : '#F4F6F7';
  const canSend = draft.trim().length > 0;

  const handleSend = () => {
    if (!conversation || !canSend) return;
    const sent = sendMessage(conversation.id, draft);
    if (sent) {
      setDraft('');
      requestAnimationFrame(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      });
    }
  };

  if (!conversation) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]}>
        <View style={[styles.header, { borderBottomColor: dividerColor }]}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <Text style={[styles.backText, { color: palette.tint }]}>‹ Back</Text>
          </Pressable>
          <Text style={[styles.headerTitle, { color: palette.text }]}>Not Found</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: palette.icon }]}>
            Conversation not found.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderMessage = ({ item }: { item: Message }) => {
    const isOutgoing = item.senderId === CURRENT_USER_ID;

    return (
      <View
        style={[
          styles.messageRow,
          isOutgoing ? styles.messageRowOutgoing : styles.messageRowIncoming,
        ]}>
        <View
          style={[
            styles.bubble,
            isOutgoing
              ? [styles.bubbleOutgoing, { backgroundColor: palette.tint }]
              : [styles.bubbleIncoming, { backgroundColor: incomingBubbleBg }],
          ]}>
          <Text
            style={[
              styles.messageText,
              { color: isOutgoing ? '#FFFFFF' : palette.text },
            ]}>
            {item.text}
          </Text>
          <Text
            style={[
              styles.timestamp,
              {
                color: isOutgoing ? 'rgba(255,255,255,0.8)' : palette.icon,
              },
            ]}>
            {formatMessageTime(item.timestamp)}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.header, { borderBottomColor: dividerColor }]}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Back to chats">
            <Text style={[styles.backText, { color: palette.tint }]}>‹ Back</Text>
          </Pressable>

          <View style={styles.headerCenter}>
            <Text
              style={[styles.headerTitle, { color: palette.text }]}
              numberOfLines={1}>
              {conversation.contact.name}
            </Text>
            <Text style={[styles.headerSubtitle, { color: palette.icon }]}>
              {conversation.contact.isOnline ? 'Online' : 'Offline'}
            </Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>

        <FlatList
          ref={flatListRef}
          data={conversation.messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={
            conversation.messages.length === 0
              ? styles.messagesListEmpty
              : styles.messagesList
          }
          ListEmptyComponent={
            <View style={styles.emptyConversation}>
              <Text style={[styles.emptyConversationText, { color: palette.icon }]}>
                Send a message to start the conversation 🏓
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: false })
          }
        />

        <View style={[styles.composer, { borderTopColor: dividerColor }]}>
          <TextInput
            style={[
              styles.input,
              { backgroundColor: inputBg, color: palette.text },
            ]}
            value={draft}
            onChangeText={setDraft}
            placeholder="Message..."
            placeholderTextColor={palette.icon}
            multiline
            returnKeyType="send"
            blurOnSubmit={false}
            onSubmitEditing={handleSend}
          />
          <Pressable
            onPress={handleSend}
            disabled={!canSend}
            style={[
              styles.sendButton,
              {
                backgroundColor: canSend ? palette.tint : dividerColor,
                opacity: canSend ? 1 : 0.6,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !canSend }}>
            <IconSymbol name="paperplane.fill" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  keyboardView: {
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
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: FontSize.xs,
    marginTop: 1,
  },
  headerSpacer: {
    minWidth: 64,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: FontSize.md,
  },
  messagesList: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: 10,
  },
  messagesListEmpty: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  emptyConversation: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyConversationText: {
    fontSize: FontSize.md,
    textAlign: 'center',
  },
  messageRow: {
    flexDirection: 'row',
    width: '100%',
  },
  messageRowIncoming: {
    justifyContent: 'flex-start',
  },
  messageRowOutgoing: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    gap: 4,
  },
  bubbleIncoming: {
    borderBottomLeftRadius: 4,
  },
  bubbleOutgoing: {
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
  },
  timestamp: {
    fontSize: FontSize.xs,
    alignSelf: 'flex-end',
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 110,
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    fontSize: 15,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
