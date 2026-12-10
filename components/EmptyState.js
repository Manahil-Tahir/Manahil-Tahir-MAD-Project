import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../constants/theme';

export default function EmptyState({ icon = 'sparkles-outline', title, message }) {
  return (
    <View style={styles.wrap}>
      <Ionicons name={icon} size={48} color={colors.secondary} />
      <Text style={styles.title}>{title}</Text>
      {!!message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  title: { ...typography.h2, marginTop: spacing.md, textAlign: 'center' },
  message: { ...typography.caption, marginTop: spacing.sm, textAlign: 'center' },
});
