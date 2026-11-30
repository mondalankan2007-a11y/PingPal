import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { FontSize, Spacing } from '@/constants/Theme';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Text } from 'react-native';

export default function ExploreScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>Explore</Text>
      </View>
      <View style={styles.placeholder}>
        <IconSymbol name="magnifyingglass" size={48} color={palette.icon} />
        <Text style={[styles.heading, { color: palette.text }]}>
          Discover new contacts
        </Text>
        <Text style={[styles.hint, { color: palette.icon }]}>
          Contact discovery and search will live here in a future update.
        </Text>
      </View>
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
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    gap: 12,
  },
  heading: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
  hint: {
    fontSize: FontSize.md,
    textAlign: 'center',
    lineHeight: 22,
  },
});
