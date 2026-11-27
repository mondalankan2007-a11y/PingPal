import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function ChatsScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">PingPal — Simple Chat</ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>
          Your conversations will appear here.
        </ThemedText>
      </View>

      <View style={styles.placeholder}>
        <ThemedText type="defaultSemiBold">🏓 Ready to chat!</ThemedText>
        <ThemedText style={styles.hint}>
          Chat screens coming in the next commit.
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 32,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.6,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  hint: {
    opacity: 0.5,
    textAlign: 'center',
  },
});
