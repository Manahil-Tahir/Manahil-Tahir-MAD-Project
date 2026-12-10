import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows, spacing } from '../constants/theme';
import AnimatedPressable from './AnimatedPressable';
import AppImage from './AppImage';

export default function TutorialCard({ tutorial, onPress, width }) {
  const assetId = `img-${tutorial.id}`;
  return (
    <AnimatedPressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, width ? { width } : null, pressed && styles.pressed]}
    >
      <AppImage assetId={assetId} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {tutorial.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={13} color={colors.textSecondary} />
          <Text style={styles.meta}> {tutorial.durationMin} min</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{tutorial.level}</Text>
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadows.card,
  },
  pressed: { opacity: 0.8 },
  image: { height: 120, borderRadius: 0 },
  body: { padding: spacing.md },
  title: { fontSize: 14, fontWeight: '700', color: colors.text, minHeight: 38 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  meta: { fontSize: 12, color: colors.textSecondary },
  badge: {
    marginLeft: 'auto',
    backgroundColor: colors.background,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeText: { fontSize: 10, fontWeight: '700', color: colors.secondary },
});
