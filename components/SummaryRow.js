import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../constants/theme';

export default function SummaryRow({ label, value, bold, color }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.value, bold && styles.bold, color ? { color } : null]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  label: { fontSize: 13, color: colors.textSecondary, flex: 1, paddingRight: spacing.md },
  value: { fontSize: 13, color: colors.text, fontWeight: '600' },
  bold: { fontSize: 16, fontWeight: '800', color: colors.text },
});
