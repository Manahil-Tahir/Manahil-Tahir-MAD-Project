import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Skeleton from './Skeleton';
import { colors, radii } from '../constants/theme';
import { getImageAsset, imageFallback } from '../data/imageAssets';

export default function AppImage({ assetId, style, resizeMode = 'cover' }) {
  const asset = getImageAsset(assetId);
  const usable = asset && asset.status === 'verified' && !!asset.imageUrl;
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  if (!usable || failed) {
    return (
      <View style={[styles.box, styles.fallback, style]}>
        <Ionicons name="image-outline" size={28} color={colors.textSecondary} />
        <Text style={styles.fallbackText}>{imageFallback.label}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.box, style]}>
      {loading && <Skeleton style={[StyleSheet.absoluteFill, { borderRadius: 0 }]} />}
      <Image
        source={{ uri: asset.imageUrl }}
        style={StyleSheet.absoluteFill}
        contentFit={resizeMode}
        cachePolicy="memory-disk"
        transition={250}
        onLoad={() => setLoading(false)}
        onError={() => setFailed(true)}
        accessibilityLabel={asset.displayName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.card, borderRadius: radii.md, overflow: 'hidden' },
  fallback: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  fallbackText: { fontSize: 11, color: colors.textSecondary, marginTop: 4 },
});
