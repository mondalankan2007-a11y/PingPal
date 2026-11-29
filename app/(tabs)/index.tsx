import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ConversationRow } from '@/components/ConversationRow';
import { Colors } from '@/constants/Colors';
import { FontSize, Spacing } from '@/constants/Theme';
import { useConversations } from '@/context/ConversationsContext';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function ChatsScreen() {
  const router = useRouter();
  const { conversations } = useConversations();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];
  const dividerColor = colorScheme === 'dark' ? '#242729' : '#ECEEEF';

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'left', 'right']}>
      <View style={[styles.header, { borderBottomColor: dividerColor }]}>
        <Text style={[styles.title, { color: palette.text }]}>
          PingPal — Simple Chat
        </Text>
      </View>

      <FlatList
        data={conversations}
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
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 84,
  },
});
