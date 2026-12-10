import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, brand } from '../constants/theme';

export default function BrandHeader({ showTagline = true }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.name}>{brand.name}</Text>
      {showTagline && <Text style={styles.tagline}>{brand.tagline}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    backgroundColor: colors.background,
  },
  name: typography.brand,
  tagline: typography.tagline,
});
