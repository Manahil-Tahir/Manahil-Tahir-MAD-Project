import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../constants/theme';
import {
    videos as allVideos,
    videoThumb,
    videoTopics,
    videoUrl,
} from '../data/videos';

function VideoRow({ video }) {
  const open = () => Linking.openURL(videoUrl(video)).catch(() => {});
  return (
    <Pressable style={styles.card} onPress={open}>
      <View style={styles.thumbWrap}>
        <Image source={{ uri: videoThumb(video) }} style={styles.thumb} resizeMode="cover" />
        <View style={styles.playWrap}>
          <Ionicons name="play" size={22} color="#FFFFFF" />
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{video.title}</Text>
        <Text style={styles.meta}>Opens in YouTube</Text>
      </View>
    </Pressable>
  );
}

// videos: agar diya jaye to wahi dikhengi (tutorial detail), warna topic chips ke saath sab.
export default function VideoSection({ videos, title = 'Watch & Learn', subtitle }) {
  const [topic, setTopic] = useState('all');
  const fixed = Array.isArray(videos);
  const list = fixed ? videos : allVideos.filter((v) => topic === 'all' || v.topicId === topic);
  if (fixed && list.length === 0) return null;

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>{title}</Text>
      {!!subtitle && <Text style={styles.sub}>{subtitle}</Text>}

      {!fixed && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {[{ id: 'all', name: 'All' }, ...videoTopics].map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setTopic(t.id)}
              style={[styles.chip, topic === t.id && styles.chipActive]}
            >
              <Text style={[styles.chipText, topic === t.id && styles.chipTextActive]}>{t.name}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}

      {list.map((v) => (
        <VideoRow key={v.youtubeId} video={v} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.xl },
  heading: { ...typography.h2 },
  sub: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  chips: { gap: spacing.sm, paddingVertical: spacing.md, paddingRight: spacing.lg },
  chip: {
    paddingHorizontal: spacing.md + 2, paddingVertical: spacing.sm, borderRadius: radii.pill,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.text },
  chipTextActive: { color: colors.white },
  card: {
    flexDirection: 'row', gap: spacing.md, backgroundColor: colors.card, borderRadius: radii.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.sm, marginTop: spacing.md,
  },
  thumbWrap: { width: 132, height: 76, borderRadius: radii.md, overflow: 'hidden', backgroundColor: colors.border },
  thumb: { width: '100%', height: '100%' },
  playWrap: {
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.22)',
  },
  info: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 13, fontWeight: '700', color: colors.text, lineHeight: 18 },
  meta: { fontSize: 11, color: colors.textSecondary, marginTop: 4 },
});