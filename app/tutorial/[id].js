import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppImage from '../../components/AppImage';
import EmptyState from '../../components/EmptyState';
import ProductCard from '../../components/ProductCard';
import VideoSection from '../../components/VideoSection';
import { colors, radii, spacing, typography } from '../../constants/theme';
import { getProduct } from '../../data/products';
import { getTutorial, getTutorialCost, resolveMaterials } from '../../data/tutorials';
import { getVideosForTutorial } from '../../data/videos';
import { formatPrice } from '../../services/cartLogic';
function ShopButton({ onPress }) {
  return (
    <Pressable style={styles.shopBtn} onPress={onPress}>
      <Ionicons name="bag-handle" size={22} color={colors.white} />
      <View style={{ flex: 1 }}>
        <Text style={styles.shopTitle}>Shop This Craft</Text>
        <Text style={styles.shopSub}>Add all the materials to your cart</Text>
      </View>
      <Ionicons name="arrow-forward" size={20} color={colors.white} />
    </Pressable>
  );
}

export default function TutorialDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [have, setHave] = useState({});
  const tutorial = getTutorial(Array.isArray(id) ? id[0] : id);

  if (!tutorial) {
    return (
      <View style={styles.screen}>
        <EmptyState icon="alert-circle-outline" title="Tutorial not found" message="This tutorial is not available." />
      </View>
    );
  }

  const materials = resolveMaterials(tutorial);
  const cost = getTutorialCost(tutorial);
  const related = tutorial.relatedProductIds.map(getProduct).filter(Boolean);
  const goShop = () => router.push(`/shop-craft/${tutorial.id}`);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <AppImage assetId={tutorial.imageId} style={styles.image} />
      <Text style={styles.title}>{tutorial.title}</Text>

      <View style={styles.metaRow}>
        <View style={styles.badge}><Text style={styles.badgeText}>{tutorial.level}</Text></View>
        <View style={styles.meta}>
          <Ionicons name="time-outline" size={15} color={colors.textSecondary} />
          <Text style={styles.metaText}>{tutorial.durationMin} min</Text>
        </View>
        <View style={styles.meta}>
          <Ionicons name="wallet-outline" size={15} color={colors.textSecondary} />
          <Text style={styles.metaText}>About {formatPrice(cost.total)}</Text>
        </View>
      </View>
      <Text style={styles.costNote}>
        Estimated cost of the {cost.pricedCount} store material{cost.pricedCount === 1 ? '' : 's'}
        {cost.unpricedCount > 0 ? ` (${cost.unpricedCount} other item${cost.unpricedCount === 1 ? '' : 's'} have no store price)` : ''}.
      </Text>

      <Text style={styles.desc}>{tutorial.description}</Text>
      <ShopButton onPress={goShop} />
      <VideoSection
        videos={getVideosForTutorial(tutorial)}
        title="Watch how it's done"
        subtitle="Related video lessons on YouTube."
      />
      <Text style={styles.section}>Materials checklist</Text>
      <View style={styles.card}>
        {materials.map((m, idx) => {
          const key = `${idx}-${m.kind === 'product' ? m.product.id : m.name}`;
          const ticked = !!have[key];
          let name = m.name;
          let detail = '';
          let detailColor = colors.textSecondary;
          if (m.kind === 'product') {
            name = m.product.name;
            const s = m.product.stock;
            detail = `${formatPrice(m.product.price)} each - ${s <= 0 ? 'Out of stock' : s <= 10 ? `Only ${s} left` : 'In stock'}`;
            if (s <= 0) detailColor = colors.danger;
          } else if (m.kind === 'missing') {
            detail = 'Not in the store yet';
            detailColor = colors.danger;
          } else {
            detail = m.note;
          }
          return (
            <Pressable key={key} style={styles.matRow} onPress={() => setHave((p) => ({ ...p, [key]: !p[key] }))}>
              <Ionicons name={ticked ? 'checkbox' : 'square-outline'} size={24} color={colors.primary} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.matName, ticked && styles.struck]}>{name}</Text>
                <Text style={[styles.matDetail, { color: detailColor }]}>{detail}</Text>
              </View>
              <Text style={styles.matQty}>x {m.quantity}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.hint}>Tap an item to tick it off if you already have it. The shopping page lets you choose what to buy.</Text>

      <Text style={styles.section}>Instructions</Text>
      {tutorial.steps.map((s, i) => (
        <View key={i} style={styles.stepRow}>
          <View style={styles.stepNum}><Text style={styles.stepNumText}>{i + 1}</Text></View>
          <Text style={styles.stepText}>{s}</Text>
        </View>
      ))}

      <ShopButton onPress={goShop} />

      {related.length > 0 && (
        <View>
          <Text style={styles.section}>Related stationery</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} width={160} onPress={() => router.push(`/product/${p.id}`)} />
            ))}
          </ScrollView>
        </View>
      )}
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  image: { height: 250, borderRadius: radii.xl },
  title: { ...typography.h1, marginTop: spacing.md },
  metaRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.sm },
  badge: { backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: 3 },
  badgeText: { color: colors.white, fontSize: 11, fontWeight: '800' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  costNote: { fontSize: 11, color: colors.textSecondary, marginTop: 4 },
  desc: { ...typography.body, color: colors.textSecondary, marginTop: spacing.md, lineHeight: 21 },
  shopBtn: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.primary,
    borderRadius: radii.xl, padding: spacing.lg, marginTop: spacing.lg,
  },
  shopTitle: { color: colors.white, fontSize: 17, fontWeight: '800' },
  shopSub: { color: colors.border, fontSize: 12, marginTop: 1 },
  section: { ...typography.h2, marginTop: spacing.xl, marginBottom: spacing.md },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  matRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  matName: { fontSize: 14, fontWeight: '700', color: colors.text },
  struck: { textDecorationLine: 'line-through', color: colors.textSecondary },
  matDetail: { fontSize: 12, marginTop: 2 },
  matQty: { fontSize: 14, fontWeight: '800', color: colors.primary },
  hint: { fontSize: 11, color: colors.textSecondary, marginTop: spacing.sm },
  stepRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  stepNum: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { color: colors.white, fontWeight: '800', fontSize: 13 },
  stepText: { flex: 1, fontSize: 14, color: colors.text, lineHeight: 21, paddingTop: 4 },
  hList: { gap: spacing.md },
});
