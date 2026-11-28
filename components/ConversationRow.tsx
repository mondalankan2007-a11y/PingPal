import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSize, Spacing } from '@/constants/Theme';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Conversation } from '@/types';

interface ConversationRowProps {
  conversation: Conversation;
  onPress?: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60_000);

  if (diffMins < 1) return 'Now';
  if (diffMins < 60) return `${diffMins}m`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d`;

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function ConversationRow({ conversation, onPress }: ConversationRowProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const { contact, messages, unreadCount } = conversation;
  const lastMessage = messages[messages.length - 1];
  const initials = getInitials(contact.name);
  const hasUnread = unreadCount > 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: pressed
            ? colorScheme === 'dark'
              ? '#1F2325'
              : '#F4F6F7'
            : palette.background,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Conversation with ${contact.name}`}>
      <View style={styles.avatarWrapper}>
        <View style={[styles.avatar, { backgroundColor: palette.tint }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        {contact.isOnline ? (
          <View
            style={[
              styles.onlineDot,
              { borderColor: palette.background, backgroundColor: '#25D366' },
            ]}
          />
        ) : null}
      </View>

      <View style={styles.content}>
        <View style={styles.topLine}>
          <Text
            style={[styles.name, { color: palette.text }]}
            numberOfLines={1}
            ellipsizeMode="tail">
            {contact.name}
          </Text>
          {lastMessage ? (
            <Text
              style={[
                styles.time,
                { color: hasUnread ? palette.tint : palette.icon },
              ]}>
              {formatTimestamp(lastMessage.timestamp)}
            </Text>
          ) : null}
        </View>

        <View style={styles.bottomLine}>
          <Text
            style={[
              styles.preview,
              {
                color: hasUnread ? palette.text : palette.icon,
                fontWeight: hasUnread ? '600' : '400',
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail">
            {lastMessage ? lastMessage.text : 'No messages yet'}
          </Text>

          {hasUnread ? (
            <View style={[styles.badge, { backgroundColor: palette.tint }]}>
              <Text style={styles.badgeText}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    minHeight: 74,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: FontSize.md,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  name: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  time: {
    fontSize: FontSize.xs,
    fontWeight: '500',
  },
  bottomLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  preview: {
    flex: 1,
    fontSize: 14,
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: FontSize.xs,
    fontWeight: '700',
  },
});
