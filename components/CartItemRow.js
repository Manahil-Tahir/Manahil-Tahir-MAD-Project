import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppImage from './AppImage';
import QuantityStepper from './QuantityStepper';
import { colors, spacing, radii, shadows } from '../constants/theme';
import { formatPrice } from '../services/cartLogic';

export default function CartItemRow({ line, onOpen, onChangeQty, onRemove }) {
  const { product, quantity, lineTotal, issue, available } = line;
  const out = issue === 'out-of-stock';
  return (
    <View style={styles.card}>
      <Pressable onPress={onOpen}>
        <AppImage assetId={product.imageId || `img-${product.id}`} style={styles.image} />
      </Pressable>
      <View style={styles.info}>
        <Pressable onPress={onOpen}>
          <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        </Pressable>
        <Text style={styles.unit}>{product.isKit ? 'Complete kit price' : `${formatPrice(product.price)} each`}</Text>
        {out && <Text style={styles.warn}>Out of stock - remove to continue</Text>}
        {issue === 'low-stock' && <Text style={styles.warn}>Only {available} available - reduce quantity</Text>}
        <View style={styles.bottom}>
          {!out && <QuantityStepper value={quantity} min={1} max={product.stock || 20} onChange={onChangeQty} />}
          <Text style={styles.lineTotal}>{formatPrice(lineTotal)}</Text>
        </View>
      </View>
      <Pressable onPress={onRemove} hitSlop={10} style={styles.remove} accessibilityLabel={`Remove ${product.name}`}>
        <Ionicons name="trash-outline" size={20} color={colors.danger} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, gap: spacing.md, ...shadows.card,
  },
  image: { width: 84, height: 84 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '700', color: colors.text, paddingRight: spacing.xl },
  unit: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  warn: { fontSize: 11, fontWeight: '700', color: colors.danger, marginTop: 4 },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  lineTotal: { fontSize: 15, fontWeight: '800', color: colors.primary },
  remove: { position: 'absolute', top: spacing.md, right: spacing.md },
});
