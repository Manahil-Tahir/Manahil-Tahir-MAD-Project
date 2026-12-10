import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii } from '../constants/theme';
import { useProfile } from '../context/ProfileContext';
import { PAYMENT_METHODS } from '../services/cartLogic';

function LinkRow({ icon, label, onPress }) { return <Pressable style={styles.linkRow} onPress={onPress} accessibilityRole="button" accessibilityLabel={label}><Ionicons name={icon} size={22} color={colors.primary} /><Text style={styles.linkLabel}>{label}</Text><Ionicons name="chevron-forward" size={18} color={colors.textSecondary} /></Pressable>; }
export default function SettingsScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useProfile();
  const setMode = async (mode) => {
    // Store the user's preference without calling platform-specific Appearance APIs.
    // The app's shared palette is currently light-themed on both web and native.
    await updatePreferences({ appearanceMode: mode });
  };
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <Stack.Screen options={{ title: 'Settings' }} />
    <Text style={styles.section}>Appearance mode</Text>
    <Text style={styles.note}>Choose and save your preferred appearance setting. The current Craftora screens use the light colour theme.</Text>
    {['system','light','dark'].map((mode) => { const active = (preferences.appearanceMode || 'system') === mode; return <Pressable key={mode} style={[styles.payCard, active && styles.payCardActive]} onPress={() => setMode(mode)}><Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={22} color={colors.primary} /><View style={{flex:1}}><Text style={styles.payTitle}>{mode === 'system' ? 'System default' : mode === 'light' ? 'Light mode' : 'Dark mode'}</Text><Text style={styles.payDesc}>{mode === 'system' ? 'Follow your phone settings.' : mode === 'light' ? 'Use the light appearance.' : 'Use the dark appearance where supported by the device.'}</Text></View></Pressable>; })}
    <Text style={styles.section}>Default payment method</Text>
    <Text style={styles.note}>Pre-selected at checkout. Never save card PINs, passwords or OTPs.</Text>
    {PAYMENT_METHODS.map((m) => { const active = preferences.paymentMethodId === m.id; return <Pressable key={m.id} style={[styles.payCard, active && styles.payCardActive]} onPress={() => updatePreferences({ paymentMethodId: m.id })}><Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={22} color={colors.primary} /><View style={{flex:1}}><Text style={styles.payTitle}>{m.label}</Text><Text style={styles.payDesc}>{m.description}</Text></View></Pressable>; })}
    <Text style={styles.section}>More</Text>
    <View style={styles.linkCard}><LinkRow icon="person-outline" label="My details and saved locations" onPress={() => router.push('/profile')} /><View style={styles.sep} /><LinkRow icon="shield-checkmark-outline" label="Privacy Policy" onPress={() => router.push('/info/privacy')} /></View>
    <Text style={styles.footer}>Your appearance preference is saved on this phone. Dark theme styling is not yet applied across every screen.</Text><View style={{height:spacing.xxl}} />
  </ScrollView>;
}
const styles=StyleSheet.create({screen:{flex:1,backgroundColor:colors.background},content:{padding:spacing.lg},section:{fontSize:17,fontWeight:'800',color:colors.text,marginTop:spacing.lg,marginBottom:spacing.sm},note:{fontSize:12,color:colors.textSecondary,marginBottom:spacing.md},payCard:{flexDirection:'row',gap:spacing.md,alignItems:'flex-start',padding:spacing.lg,marginBottom:spacing.md,backgroundColor:colors.card,borderRadius:radii.lg,borderWidth:1.5,borderColor:colors.border},payCardActive:{borderColor:colors.primary,backgroundColor:colors.white},payTitle:{fontSize:14,fontWeight:'800',color:colors.text,textTransform:'capitalize'},payDesc:{fontSize:12,color:colors.textSecondary,marginTop:3,lineHeight:17},linkCard:{backgroundColor:colors.card,borderRadius:radii.lg,borderWidth:1,borderColor:colors.border},linkRow:{flexDirection:'row',alignItems:'center',gap:spacing.md,padding:spacing.lg,minHeight:52},linkLabel:{flex:1,fontSize:14,fontWeight:'600',color:colors.text},sep:{height:1,backgroundColor:colors.border,marginHorizontal:spacing.lg},footer:{textAlign:'center',fontSize:11,color:colors.textSecondary,marginTop:spacing.xl}});
