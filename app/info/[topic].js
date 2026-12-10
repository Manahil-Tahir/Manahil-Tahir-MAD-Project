import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import EmptyState from '../../components/EmptyState';
import { colors, spacing, radii } from '../../constants/theme';
import { getInfoPage } from '../../data/infoPages';

export default function InfoScreen() {
  const { topic } = useLocalSearchParams();
  const page = getInfoPage(Array.isArray(topic) ? topic[0] : topic);

  if (!page) {
    return (
      <View style={styles.screen}>
        <Stack.Screen options={{ title: 'Craftora' }} />
        <EmptyState icon="alert-circle-outline" title="Page not found" message="This page is not available." />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Stack.Screen options={{ title: page.title }} />
      {page.sections.map((s) => (
        <View key={s.heading} style={styles.card}>
          <Text style={styles.heading}>{s.heading}</Text>
          <Text style={styles.body}>{s.body}</Text>
        </View>
      ))}
      <View style={{ height: spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, marginBottom: spacing.md },
  heading: { fontSize: 15, fontWeight: '800', color: colors.text },
  body: { fontSize: 13, color: colors.textSecondary, marginTop: 6, lineHeight: 20 },
});
