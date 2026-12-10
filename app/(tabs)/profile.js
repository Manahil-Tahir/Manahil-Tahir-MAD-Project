import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { colors, radii, spacing, typography } from '../../constants/theme';
import { useOrders } from '../../context/OrdersContext';
import { useProfile } from '../../context/ProfileContext';
import { useWishlist } from '../../context/WishlistContext';
import { studentDiscount } from '../../data/products';
import { BUNDLE_RULE, DELIVERY, formatPrice } from '../../services/cartLogic';
import { cleanCustomer, hasErrors, validateCustomer } from '../../services/validators';

function LinkRow({ icon, label, detail, onPress }) {
  return <Pressable style={styles.linkRow} onPress={onPress}><Ionicons name={icon} size={22} color={colors.primary} /><View style={{ flex: 1 }}><Text style={styles.linkLabel}>{label}</Text>{!!detail && <Text style={styles.linkDetail}>{detail}</Text>}</View><Ionicons name="chevron-forward" size={18} color={colors.textSecondary} /></Pressable>;
}

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useProfile();
  const { count: wishCount } = useWishlist();
  const { orders } = useOrders();
  const [form, setForm] = useState({ name: profile.name || '', phone: profile.phone || '', address: profile.address || '', city: profile.city || '', email: profile.email || '', location: profile.location || '', deliveryNote: profile.deliveryNote || '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [locating, setLocating] = useState(false);
  const [coordinates, setCoordinates] = useState(profile.coordinates || null);
  const [savedLocations, setSavedLocations] = useState(Array.isArray(profile.savedLocations) ? profile.savedLocations : []);
  const timer = useRef(null);

  useEffect(() => {
    setForm({ name: profile.name || '', phone: profile.phone || '', address: profile.address || '', city: profile.city || '', email: profile.email || '', location: profile.location || '', deliveryNote: profile.deliveryNote || '' });
    setSavedLocations(Array.isArray(profile.savedLocations) ? profile.savedLocations : []);
    setCoordinates(profile.coordinates || null);
  }, [profile]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const setField = (key, value) => { setForm((f) => ({ ...f, [key]: value })); if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined })); };
  const save = async () => {
    const all = validateCustomer(form); const errs = {};
    ['name', 'phone', 'address', 'city'].forEach((k) => { if (String(form[k] || '').trim() && all[k]) errs[k] = all[k]; });
    setErrors(errs); if (hasErrors(errs)) { setStatus('Please correct the highlighted fields.'); return; }
    const c = cleanCustomer(form);
    const updated = { name: c.name, phone: c.phone, address: c.address, city: c.city, email: String(form.email || '').trim(), location: String(form.location || '').trim(), deliveryNote: String(form.deliveryNote || '').trim(), coordinates, savedLocations };
    const ok = await updateProfile(updated); setForm(updated); setStatus(ok ? 'Your details have been saved. You can edit them anytime.' : 'Could not save. Please try again.');
    if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setStatus(''), 3500);
  };

  const useCurrentLocation = async () => {
    setLocating(true); setStatus('');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') { Alert.alert('Location permission needed', 'Allow location access in your phone settings, then try again. You can also type your address manually.'); return; }
      let position = null;
      try { position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced, mayShowUserSettingsDialog: true }); } catch (_) { position = await Location.getLastKnownPositionAsync({}); }
      if (!position) throw new Error('No GPS fix available');
      const coords = { latitude: position.coords.latitude, longitude: position.coords.longitude };
      setCoordinates(coords);
      let place = {};
      try { const results = await Location.reverseGeocodeAsync(position.coords); place = results && results[0] ? results[0] : {}; } catch (_) { place = {}; }
      const address = [place.name, place.streetNumber, place.street, place.district].filter(Boolean).join(', ') || `Latitude ${coords.latitude.toFixed(5)}, Longitude ${coords.longitude.toFixed(5)}`;
      const city = place.city || place.subregion || place.region || '';
      const label = [address, city, place.country].filter(Boolean).join(', ');
      setForm((f) => ({ ...f, address: place.street ? address : f.address || address, city: city || f.city, location: label }));
      setStatus('Location found. Save details or add it to your saved places.');
    } catch (error) {
      const message = Platform.OS === 'web' ? 'On web, location works only on HTTPS or localhost and after browser permission is allowed.' : 'Could not get a GPS fix. Turn on Location Services and try again.';
      Alert.alert('Location unavailable', message);
    } finally { setLocating(false); }
  };

  const saveCurrentPlace = async () => {
    if (!form.location && !coordinates) { Alert.alert('No location yet', 'Tap Use current location first, or enter an address.'); return; }
    const place = { id: String(Date.now()), label: form.location || `${form.address}, ${form.city}`, address: form.address, city: form.city, coordinates: coordinates || null };
    const next = [place, ...savedLocations].slice(0, 20);
    setSavedLocations(next);
    const ok = await updateProfile({ savedLocations: next, coordinates, location: form.location });
    setStatus(ok ? 'Place added to your saved locations.' : 'Could not save this place.');
  };

  const choosePlace = (place) => {
    setForm((f) => ({ ...f, address: place.address || f.address, city: place.city || f.city, location: place.label || f.location }));
    setCoordinates(place.coordinates || null);
    setStatus('Saved place selected. Press Save details to make it your delivery address.');
  };
  const removePlace = async (id) => { const next = savedLocations.filter((x) => x.id !== id); setSavedLocations(next); await updateProfile({ savedLocations: next }); };
  const openMap = async (place) => {
    const query = place.coordinates ? `${place.coordinates.latitude},${place.coordinates.longitude}` : `${place.address || ''} ${place.city || ''}`.trim();
    if (!query) { Alert.alert('No map location', 'Add an address or use current location first.'); return; }
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    try { await Linking.openURL(url); } catch (_) { Alert.alert('Map unavailable', 'Could not open Maps on this device.'); }
  };
  const openAllLocations = async () => {
    const points = savedLocations.filter((p) => p.coordinates).map((p) => `${p.coordinates.latitude},${p.coordinates.longitude}`);
    if (points.length < 2) { Alert.alert('Add more places', 'Save at least two locations to view a multi-stop map.'); return; }
    const origin = points[0], destination = points[points.length - 1], waypoints = points.slice(1, -1).join('|');
    const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}${waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : ''}`;
    try { await Linking.openURL(url); } catch (_) { Alert.alert('Map unavailable', 'Could not open Maps on this device.'); }
  };

  const initial = (form.name || 'C').trim().charAt(0).toUpperCase();
  const field = (key, label, extra) => <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput style={[styles.input, errors[key] && styles.inputError, extra && extra.multiline && { minHeight: 70 }]} value={form[key]} onChangeText={(t) => setField(key, t)} placeholderTextColor={colors.textSecondary} {...extra} />{!!errors[key] && <Text style={styles.error}>{errors[key]}</Text>}</View>;

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.hero}><View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View><View style={{ flex: 1 }}><Text style={styles.heroName}>{profile.name || 'Your Craftora Profile'}</Text><Text style={styles.heroSub}>Your details and delivery preferences</Text></View></View>
          <Pressable style={styles.accountButton} onPress={() => router.push('/account')}><Ionicons name="cloud-outline" size={21} color={colors.primary} /><View style={{flex:1}}><Text style={styles.accountTitle}>Craftora Account</Text><Text style={styles.accountSub}>Sign in or create an account to sync your data</Text></View><Ionicons name="chevron-forward" size={18} color={colors.textSecondary} /></Pressable>
          <Text style={styles.section}>My details</Text>
          {field('name', 'Full name', { placeholder: 'Enter your name', autoCapitalize: 'words' })}
          {field('phone', 'Phone number', { placeholder: 'Enter your phone number', keyboardType: 'phone-pad' })}
          {field('email', 'Email (optional)', { placeholder: 'Enter your email', keyboardType: 'email-address', autoCapitalize: 'none' })}
          {field('address', 'Delivery address', { placeholder: 'House / street / area', multiline: true, textAlignVertical: 'top' })}
          {field('city', 'City', { placeholder: 'Enter your city', autoCapitalize: 'words' })}
          {field('location', 'Location label (optional)', { placeholder: 'e.g. Home, University, Office' })}
          <Pressable style={styles.locationBtn} onPress={useCurrentLocation} disabled={locating}>{locating ? <ActivityIndicator color={colors.primary} /> : <Ionicons name="locate-outline" size={18} color={colors.primary} />}<Text style={styles.locationBtnText}>{locating ? 'Finding location...' : 'Use current location'}</Text></Pressable>
          {!!coordinates && <Text style={styles.coordinates}>GPS: {coordinates.latitude.toFixed(5)}, {coordinates.longitude.toFixed(5)}</Text>}
          {!!coordinates && <Pressable onPress={() => openMap({ coordinates, address: form.address, city: form.city })} style={styles.mapPreviewCard}>
            <Image source={{ uri: `https://staticmap.openstreetmap.de/staticmap.php?center=${coordinates.latitude},${coordinates.longitude}&zoom=15&size=640x280&maptype=mapnik&markers=${coordinates.latitude},${coordinates.longitude},red-pushpin` }} style={styles.mapPreview} contentFit="cover" />
            <View style={styles.mapPreviewFooter}><Ionicons name="map-outline" size={17} color={colors.primary} /><Text style={styles.mapBtnText}>Open interactive map</Text></View>
          </Pressable>}
          <Pressable style={styles.mapBtn} onPress={() => openMap({ coordinates, address: form.address, city: form.city })}><Ionicons name="map-outline" size={17} color={colors.primary} /><Text style={styles.mapBtnText}>View current address on map</Text></Pressable>
          <Pressable style={styles.locationBtn} onPress={saveCurrentPlace}><Ionicons name="bookmark-outline" size={17} color={colors.primary} /><Text style={styles.locationBtnText}>Save this as another location</Text></Pressable>
          {field('deliveryNote', 'Additional details (optional)', { placeholder: 'Apartment, floor, landmark or delivery instructions', multiline: true, textAlignVertical: 'top' })}
          <Pressable style={styles.saveBtn} onPress={save}><Text style={styles.saveText}>Save / Update details</Text></Pressable>
          {!!status && <Text style={styles.status}>{status}</Text>}
          <Text style={styles.note}>You can edit these details and saved places whenever you need.</Text>

          <Text style={styles.section}>Saved locations ({savedLocations.length})</Text>
          {savedLocations.length === 0 ? <View style={styles.emptyPlaces}><Ionicons name="location-outline" size={24} color={colors.textSecondary} /><Text style={styles.emptyText}>Your saved home, university or office locations will appear here.</Text></View> : savedLocations.map((place) => <View key={place.id} style={styles.placeCard}><Pressable style={{ flex: 1 }} onPress={() => choosePlace(place)}><Text style={styles.placeName}>{place.label || 'Saved place'}</Text><Text style={styles.placeAddress}>{[place.address, place.city].filter(Boolean).join(', ')}</Text></Pressable><Pressable onPress={() => openMap(place)} style={styles.iconBtn}><Ionicons name="map-outline" size={19} color={colors.primary} /></Pressable><Pressable onPress={() => removePlace(place.id)} style={styles.iconBtn}><Ionicons name="trash-outline" size={18} color={colors.danger} /></Pressable></View>)}
          <Pressable style={[styles.mapBtn, { marginHorizontal: spacing.lg }]} onPress={openAllLocations}><Ionicons name="map" size={18} color={colors.primary} /><Text style={styles.mapBtnText}>Open multi-stop map ({savedLocations.filter((x) => x.coordinates).length} GPS places)</Text></Pressable>

          <Text style={styles.section}>Student discount</Text>
          <View style={styles.studentCard}><Ionicons name="school-outline" size={28} color={colors.primary} /><View style={{ flex: 1 }}><Text style={styles.studentTitle}>{studentDiscount.percent}% off with code {studentDiscount.code}</Text><Text style={styles.studentText}>Enter the code in your cart. The student discount does not combine with the bundle discount ({BUNDLE_RULE.percent}% for {BUNDLE_RULE.minItems}+ items); the larger discount applies. Delivery is {formatPrice(DELIVERY.charge)}, free from {formatPrice(DELIVERY.freeAbove)}.</Text></View></View>
          <Text style={styles.section}>My Craftora</Text>
          <View style={styles.linkCard}><LinkRow icon="heart-outline" label="Wishlist" detail={`${wishCount} saved item${wishCount === 1 ? '' : 's'}`} onPress={() => router.push('/wishlist')} /><View style={styles.sep} /><LinkRow icon="receipt-outline" label="My Orders" detail={`${orders.length} order${orders.length === 1 ? '' : 's'}`} onPress={() => router.push('/orders')} /></View>
          <View style={{ height: spacing.xxl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:colors.background},content:{paddingBottom:spacing.xl},accountButton:{flexDirection:'row',alignItems:'center',gap:12,marginHorizontal:spacing.lg,marginTop:spacing.md,padding:spacing.md,backgroundColor:colors.card,borderWidth:1,borderColor:colors.border,borderRadius:radii.lg},accountTitle:{fontSize:14,fontWeight:'800',color:colors.text},accountSub:{fontSize:11,color:colors.textSecondary,marginTop:3},hero:{flexDirection:'row',alignItems:'center',gap:spacing.lg,backgroundColor:colors.primary,borderRadius:radii.xl,padding:spacing.lg,marginHorizontal:spacing.lg,marginTop:spacing.sm},avatar:{width:56,height:56,borderRadius:28,backgroundColor:colors.background,alignItems:'center',justifyContent:'center'},avatarText:{fontSize:24,fontWeight:'800',color:colors.primary},heroName:{fontSize:18,fontWeight:'800',color:colors.white},heroSub:{fontSize:12,color:colors.border,marginTop:2},section:{...typography.h2,marginTop:spacing.xl,marginBottom:spacing.md,paddingHorizontal:spacing.lg},field:{marginBottom:spacing.md,paddingHorizontal:spacing.lg},label:{fontSize:13,fontWeight:'700',color:colors.text,marginBottom:6},input:{backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,borderRadius:radii.md,paddingHorizontal:spacing.md,paddingVertical:12,fontSize:14,color:colors.text},inputError:{borderColor:colors.danger,backgroundColor:'#FFF7F5'},error:{fontSize:12,color:colors.danger,marginTop:4},locationBtn:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,marginHorizontal:spacing.lg,marginTop:4,marginBottom:spacing.sm,padding:12,borderRadius:radii.md,backgroundColor:colors.card,borderWidth:1,borderColor:colors.border},locationBtnText:{color:colors.primary,fontWeight:'700',fontSize:13},coordinates:{textAlign:'center',fontSize:11,color:colors.textSecondary,marginBottom:6},mapPreviewCard:{marginHorizontal:spacing.lg,marginBottom:spacing.sm,backgroundColor:colors.card,borderRadius:radii.md,borderWidth:1,borderColor:colors.border,overflow:'hidden'},mapPreview:{width:'100%',height:140,backgroundColor:colors.border},mapPreviewFooter:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,padding:10},mapBtn:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,marginHorizontal:spacing.lg,marginBottom:spacing.sm,padding:12,borderRadius:radii.md,backgroundColor:'#EAE2D5'},mapBtnText:{color:colors.primary,fontWeight:'700',fontSize:12},saveBtn:{backgroundColor:colors.primary,borderRadius:radii.pill,paddingVertical:spacing.md+2,alignItems:'center',marginHorizontal:spacing.lg,marginTop:spacing.sm},saveText:{color:colors.white,fontWeight:'800',fontSize:14},status:{textAlign:'center',marginTop:spacing.sm,fontSize:12,fontWeight:'700',color:colors.success,paddingHorizontal:spacing.lg},note:{textAlign:'center',fontSize:11,color:colors.textSecondary,marginTop:spacing.sm},emptyPlaces:{marginHorizontal:spacing.lg,padding:spacing.lg,backgroundColor:colors.card,borderRadius:radii.lg,alignItems:'center',gap:6},emptyText:{fontSize:12,color:colors.textSecondary,textAlign:'center'},placeCard:{flexDirection:'row',alignItems:'center',gap:6,marginHorizontal:spacing.lg,marginBottom:spacing.sm,padding:spacing.md,backgroundColor:colors.card,borderRadius:radii.md,borderWidth:1,borderColor:colors.border},placeName:{fontSize:13,fontWeight:'800',color:colors.primary},placeAddress:{fontSize:11,color:colors.textSecondary,marginTop:3},iconBtn:{padding:8},studentCard:{flexDirection:'row',gap:spacing.md,alignItems:'flex-start',backgroundColor:colors.card,borderRadius:radii.lg,borderWidth:1,borderColor:colors.border,borderStyle:'dashed',padding:spacing.lg,marginHorizontal:spacing.lg},studentTitle:{fontSize:15,fontWeight:'800',color:colors.text},studentText:{fontSize:12,color:colors.textSecondary,marginTop:4,lineHeight:17},linkCard:{backgroundColor:colors.card,borderRadius:radii.lg,borderWidth:1,borderColor:colors.border,marginHorizontal:spacing.lg},linkRow:{flexDirection:'row',alignItems:'center',gap:spacing.md,padding:spacing.lg},linkLabel:{fontSize:14,fontWeight:'700',color:colors.text},linkDetail:{fontSize:12,color:colors.textSecondary,marginTop:1},sep:{height:1,backgroundColor:colors.border,marginHorizontal:spacing.lg}
});
