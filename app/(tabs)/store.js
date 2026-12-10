import { useEffect, useMemo, useState } from 'react';
import AnimatedChip from '../../components/AnimatedChip';
import {
  View, Text, FlatList, ScrollView, Pressable, Modal, Switch, StyleSheet, useWindowDimensions, Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import SearchBar from '../../components/SearchBar';
import ProductCard from '../../components/ProductCard';
import EmptyState from '../../components/EmptyState';
import { colors, spacing, radii } from '../../constants/theme';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import { PRICE_RANGES, SORT_OPTIONS, filterProducts, sortProducts } from '../../services/productFilters';
import { setLastShoppingRoute } from '../../services/navigationMemory';

function Chip(props) {
  return <AnimatedChip {...props} />;
}

export default function StoreScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { width } = useWindowDimensions();

  const [query, setQuery] = useState('');
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [priceRangeId, setPriceRangeId] = useState('any');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortId, setSortId] = useState('popular');
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Values passed from any screen; search is also filtered live as the user types.
  useEffect(() => { setLastShoppingRoute(params.category ? { pathname: '/store', params: { category: params.category } } : '/store'); }, [params.category]);

  useEffect(() => {
    if (typeof params.q === 'string') setQuery(params.q);
    else if (typeof params.search === 'string') setQuery(params.search);
  }, [params.q, params.search]);
  useEffect(() => {
    if (typeof params.category === 'string') setSelectedCategoryIds([params.category]);
  }, [params.category]);

  const results = useMemo(
    () => sortProducts(filterProducts(products, { query, categoryIds: selectedCategoryIds, priceRangeId, inStockOnly }), sortId),
    [query, selectedCategoryIds, priceRangeId, inStockOnly, sortId]
  );

  const activeFilters = (priceRangeId !== 'any' ? 1 : 0) + (inStockOnly ? 1 : 0) + (selectedCategoryIds.length ? 1 : 0) + (sortId !== 'popular' ? 1 : 0);
  const hasAnything = query.trim().length > 0 || selectedCategoryIds.length > 0 || activeFilters > 0;
  const toggleCategory = (id) => setSelectedCategoryIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const cardWidth = Math.floor((width - spacing.lg * 2 - spacing.md) / 2);

  const resetAll = () => {
    setQuery('');
    setSelectedCategoryIds([]);
    setPriceRangeId('any');
    setInStockOnly(false);
    setSortId('popular');
  };

  const header = (
    <View>
      <View style={styles.pad}>
        <SearchBar value={query} onChangeText={setQuery} onSubmit={() => Keyboard.dismiss()} placeholder="Search products by name" />
      </View>


      <View style={styles.countRow}>
        <Text style={styles.count}>
          {results.length} product{results.length === 1 ? '' : 's'}
        </Text>
        <Pressable onPress={() => setFiltersOpen(true)} style={styles.filterBtn}>
          <Ionicons name="options-outline" size={16} color={colors.primary} />
          <Text style={styles.filterBtnText}>Filters{activeFilters > 0 ? ` (${activeFilters})` : ''}</Text>
        </Pressable>
      </View>
    </View>
  );

  const empty = (
    <View style={styles.emptyWrap}>
      <EmptyState
        icon="search-outline"
        title="No products found"
        message={
          query.trim()
            ? `Nothing matches "${query.trim()}" with your current filters. Try another word or clear the filters.`
            : 'No products match your current filters. Try changing or clearing them.'
        }
      />
      {hasAnything && (
        <Pressable onPress={resetAll} style={styles.clearBtn}>
          <Text style={styles.clearBtnText}>Clear search & filters</Text>
        </Pressable>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <FlatList
        data={results}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard product={item} width={cardWidth} onPress={() => router.push(`/product/${item.id}`)} />
        )}
      />

      <Modal visible={filtersOpen} transparent animationType="slide" onRequestClose={() => setFiltersOpen(false)}>
        <View style={styles.backdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setFiltersOpen(false)} />
          <ScrollView style={styles.sheet} contentContainerStyle={{ paddingBottom: spacing.xxl }} showsVerticalScrollIndicator={false}>
            <Text style={styles.sheetTitle}>Filters</Text>

            <Text style={styles.sheetLabel}>Sort products</Text>
            {SORT_OPTIONS.map((option) => (
              <Pressable key={option.id} style={styles.radioRow} onPress={() => setSortId(option.id)}>
                <Ionicons name={sortId === option.id ? 'radio-button-on' : 'radio-button-off'} size={22} color={colors.primary} />
                <Text style={styles.radioText}>{option.label}</Text>
              </Pressable>
            ))}

            <Text style={styles.sheetLabel}>Categories (select more than one)</Text>
            <Pressable style={styles.radioRow} onPress={() => setSelectedCategoryIds([])}>
              <Ionicons name={selectedCategoryIds.length === 0 ? 'checkbox' : 'square-outline'} size={22} color={colors.primary} />
              <Text style={styles.radioText}>All categories</Text>
            </Pressable>
            {categories.map((category) => (
              <Pressable key={category.id} style={styles.radioRow} onPress={() => toggleCategory(category.id)}>
                <Ionicons name={selectedCategoryIds.includes(category.id) ? 'checkbox' : 'square-outline'} size={22} color={colors.primary} />
                <Text style={styles.radioText}>{category.name}</Text>
              </Pressable>
            ))}

            <Text style={styles.sheetLabel}>Price range</Text>
            {PRICE_RANGES.map((r) => (
              <Pressable key={r.id} style={styles.radioRow} onPress={() => setPriceRangeId(r.id)}>
                <Ionicons
                  name={priceRangeId === r.id ? 'radio-button-on' : 'radio-button-off'}
                  size={22}
                  color={colors.primary}
                />
                <Text style={styles.radioText}>{r.label}</Text>
              </Pressable>
            ))}

            <Text style={styles.sheetLabel}>Availability</Text>
            <View style={styles.switchRow}>
              <Text style={styles.radioText}>Show only in-stock items</Text>
              <Switch
                value={inStockOnly}
                onValueChange={setInStockOnly}
                trackColor={{ false: colors.border, true: colors.secondary }}
                thumbColor={colors.white}
              />
            </View>

            <View style={styles.sheetActions}>
              <Pressable
                style={styles.sheetReset}
                onPress={() => {
                  setPriceRangeId('any');
                  setInStockOnly(false);
                  setSelectedCategoryIds([]);
                  setSortId('popular');
                }}
              >
                <Text style={styles.sheetResetText}>Reset</Text>
              </Pressable>
              <Pressable style={styles.sheetApply} onPress={() => setFiltersOpen(false)}>
                <Text style={styles.sheetApplyText}>
                  Show {results.length} result{results.length === 1 ? '' : 's'}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  pad: { paddingHorizontal: spacing.lg },
  chipRow: { paddingHorizontal: spacing.lg, gap: spacing.sm, paddingTop: spacing.md },
  chip: {
    paddingHorizontal: spacing.md + 2, paddingVertical: spacing.sm, borderRadius: radii.pill,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.text },
  chipTextActive: { color: colors.white },

  countRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.md,
  },
  count: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  filterBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: radii.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  filterBtnText: { fontSize: 12, fontWeight: '700', color: colors.primary },

  listContent: { paddingBottom: spacing.xxl },
  column: { gap: spacing.md, paddingHorizontal: spacing.lg, marginBottom: spacing.md },

  emptyWrap: { alignItems: 'center', paddingVertical: spacing.xl },
  clearBtn: {
    marginTop: spacing.md, backgroundColor: colors.primary, borderRadius: radii.pill,
    paddingHorizontal: spacing.xl, paddingVertical: spacing.md,
  },
  clearBtnText: { color: colors.white, fontWeight: '700', fontSize: 13 },

  backdrop: { flex: 1, backgroundColor: 'rgba(24,49,83,0.45)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.card, borderTopLeftRadius: radii.xl, borderTopRightRadius: radii.xl,
    padding: spacing.xl, paddingBottom: spacing.xxl, maxHeight: '88%'
  },
  sheetTitle: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  sheetLabel: { fontSize: 13, fontWeight: '700', color: colors.textSecondary, marginTop: spacing.lg, marginBottom: spacing.sm },
  radioRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm },
  radioText: { fontSize: 14, color: colors.text },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetActions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  sheetReset: {
    flex: 1, alignItems: 'center', paddingVertical: spacing.md, borderRadius: radii.pill,
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white,
  },
  sheetResetText: { fontWeight: '700', color: colors.primary },
  sheetApply: { flex: 2, alignItems: 'center', paddingVertical: spacing.md, borderRadius: radii.pill, backgroundColor: colors.primary },
  sheetApplyText: { fontWeight: '700', color: colors.white },
});
