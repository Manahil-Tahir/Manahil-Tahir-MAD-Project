import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, Pressable, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppImage from '../components/AppImage';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { colors, radii, spacing, shadows } from '../constants/theme';

export default function CategoriesScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;
  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headingRow}>
          <Pressable onPress={() => router.back()} style={styles.back}><Ionicons name="arrow-back" size={20} color={colors.primary} /></Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>All Categories</Text>
            <Text style={styles.subtitle}>Find exactly what you need for your next idea.</Text>
          </View>
        </View>
        <View style={styles.grid}>
          {categories.map((category) => {
            const firstProduct = products.find((product) => product.categoryId === category.id);
            return (
              <Pressable key={category.id} onPress={() => router.push({ pathname: '/store', params: { category: category.id } })} style={({ pressed }) => [styles.card, { width: cardWidth }, pressed && { opacity: 0.82 }]}>
                {firstProduct ? <AppImage assetId={`img-${firstProduct.id}`} style={styles.image} /> : <View style={styles.imageFallback}><Ionicons name={category.icon || 'grid-outline'} size={34} color={colors.primary} /></View>}
                <View style={styles.cardText}>
                  <Text style={styles.name}>{category.name}</Text>
                  <View style={styles.shopRow}><Text style={styles.shop}>Shop now</Text><Ionicons name="arrow-forward" size={14} color={colors.primary} /></View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 36 },
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.lg },
  back: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  title: { fontSize: 22, lineHeight: 28, color: colors.primary, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.md },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', ...shadows.card },
  image: { height: 118, borderRadius: 0 },
  imageFallback: { height: 118, backgroundColor: '#EAE2D5', alignItems: 'center', justifyContent: 'center' },
  cardText: { padding: spacing.md, height: 88, justifyContent: 'space-between' },
  name: { color: colors.primary, fontSize: 13, lineHeight: 18, fontWeight: '800', minHeight: 36 },
  shopRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 },
  shop: { color: colors.primary, fontSize: 11, fontWeight: '700' },
});
