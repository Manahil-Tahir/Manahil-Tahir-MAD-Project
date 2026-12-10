import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import VideoSection from '../../components/VideoSection';

import EmptyState from '../../components/EmptyState';
import KitCard from '../../components/KitCard';
import TutorialCard from '../../components/TutorialCard';
import { colors, radii, spacing, typography } from '../../constants/theme';
import { kits } from '../../data/kits';
import { tutorialCategories, tutorialLevels, tutorials } from '../../data/tutorials';


export default function CreateScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [mode, setMode] = useState('tutorials');
  const [categoryId, setCategoryId] = useState('all');
  const [level, setLevel] = useState('all');

  useEffect(() => {
    if (params.tab === 'kits') setMode('kits');
    else setMode('tutorials');
    if (typeof params.category === 'string') setCategoryId(params.category);
    else setCategoryId('all');
    if (typeof params.level === 'string') setLevel(params.level);
    else setLevel('all');
  }, [params.tab, params.category, params.level]);

  const filtered = useMemo(
    () =>
      tutorials.filter(
        (t) => (categoryId === 'all' || t.categoryId === categoryId) && (level === 'all' || t.level === level)
      ),
    [categoryId, level]
  );

  const data = mode === 'tutorials' ? filtered : kits;

  const header = (
    <View>
      <View style={{ marginHorizontal: -spacing.lg }}>
      </View>
      <Text style={styles.title}>Create</Text>
      <Text style={styles.sub}>Learn a craft, then shop everything you need in one tap.</Text>

      <View style={styles.segment}>
        <Pressable style={[styles.segBtn, mode === 'tutorials' && styles.segActive]} onPress={() => setMode('tutorials')}>
          <Text style={[styles.segText, mode === 'tutorials' && styles.segTextActive]}>DIY Tutorials</Text>
        </Pressable>
        <Pressable style={[styles.segBtn, mode === 'kits' && styles.segActive]} onPress={() => setMode('kits')}>
          <Text style={[styles.segText, mode === 'kits' && styles.segTextActive]}>Craft Kits</Text>
        </Pressable>
        <Pressable style={styles.segBtn} onPress={() => router.push('/gift-box-builder')}>
          <Text style={styles.segText}>Gift Box</Text>
        </Pressable>
      </View>

      {mode === 'tutorials' && (
        <View style={styles.filterSummary}>
          <Text style={styles.count}>{filtered.length} tutorial{filtered.length === 1 ? '' : 's'}</Text>
          {(categoryId !== 'all' || level !== 'all') && <Text style={styles.activeFilter}>Menu filter: {tutorialCategories.find((c) => c.id === categoryId)?.name || 'All topics'} · {level === 'all' ? 'Any level' : level}</Text>}
        </View>
      )}
      {mode === 'kits' && <Text style={styles.count}>{kits.length} kits - tap a kit to see what is inside</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <FlatList
        key={mode}
        data={data}
        keyExtractor={(x) => x.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={header}
                ListFooterComponent={
          mode === 'tutorials' ? (
            <VideoSection subtitle="Free video lessons on YouTube to go with these crafts." />
          ) : null
        }
        ListEmptyComponent={
          mode === 'tutorials' ? (
            <EmptyState icon="book-outline" title="No tutorials match" message="Try a different topic or level." />
          ) : null
        }
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) =>
          mode === 'tutorials' ? (
            <TutorialCard tutorial={item} onPress={() => router.push(`/tutorial/${item.id}`)} />
          ) : (
            <KitCard kit={item} onPress={() => router.push(`/kit/${item.id}`)} />
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
  title: { ...typography.h1 },
  sub: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  segment: {
    flexDirection: 'row', backgroundColor: colors.card, borderRadius: radii.pill, borderWidth: 1,
    borderColor: colors.border, padding: 4, marginTop: spacing.lg,
  },
  segBtn: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm + 2, borderRadius: radii.pill },
  segActive: { backgroundColor: colors.primary },
  segText: { fontSize: 13, fontWeight: '700', color: colors.primary },
  segTextActive: { color: colors.white },
  filterSummary: { paddingTop: spacing.md },
  activeFilter: { fontSize: 11, color: colors.secondary, marginBottom: spacing.sm },
  count: { fontSize: 12, fontWeight: '600', color: colors.textSecondary, marginVertical: spacing.md },
});
