import { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AppImage from '../components/AppImage';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { useCart } from '../context/CartContext';
import { colors, radii, spacing } from '../constants/theme';
import { formatPrice } from '../services/cartLogic';

const GROUPS = [
  { id: 'gift-boxes', title: 'Choose a gift box' },
  { id: 'greeting-cards', title: 'Greeting cards' },
  { id: 'gift-wrap', title: 'Wrapping paper & packaging' },
  { id: 'ribbons', title: 'Ribbons & bows' },
  { id: 'notebooks', title: 'Notebooks & journals' },
  { id: 'books', title: 'Books & study registers' },
  { id: 'pens', title: 'Pens & pencils' },
  { id: 'markers', title: 'Markers & highlighters' },
  { id: 'stickers', title: 'Stickers & decorative stationery' },
  { id: 'planners', title: 'Planners & notepads' },
  { id: 'calligraphy', title: 'Calligraphy supplies' },
  { id: 'geometry', title: 'Geometry & drawing tools' },
  { id: 'art-supplies', title: 'Art & craft supplies' },
];
const giftItems = products.filter((p) => p.id !== 'p-060' && GROUPS.some((g) => g.id === p.categoryId) && p.stock > 0);

export default function GiftBoxBuilderScreen() {
  const router = useRouter();
  const { addMany, setGiftDetails } = useCart();
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState('');
  const [recipient, setRecipient] = useState('');
  const [wrap, setWrap] = useState(true);
  const selectedProducts = giftItems.filter((p) => selected.includes(p.id));
  const total = useMemo(() => selectedProducts.reduce((sum, p) => sum + p.price, 0), [selected]);
  const toggle = (id) => setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const addBox = () => {
    const hasBox = selectedProducts.some((p) => p.categoryId === 'gift-boxes');
    if (!hasBox) { Alert.alert('Choose a gift box', 'Please select at least one gift box before adding your gift to the cart.'); return; }
    const entries = selectedProducts.map((p) => ({ productId: p.id, quantity: 1 }));
    if (wrap) {
      const wrapping = products.find((p) => p.id === 'p-060');
      if (wrapping) entries.push({ productId: wrapping.id, quantity: 1 });
    }
    addMany(entries);
    setGiftDetails({ recipient: recipient.trim(), message: message.trim(), productIds: selected });
    Alert.alert('Gift box added', `${selectedProducts.length} selected products have been added to your cart.${recipient.trim() ? `
For: ${recipient.trim()}` : ''}${message.trim() ? `
Message: ${message.trim()}` : ''}` , [{ text: 'Go to cart', onPress: () => router.push({ pathname: '/cart', params: { returnTo: '/gift-box-builder' } }) }, { text: 'Continue', style: 'cancel' }]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={[]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heading}>
          <Pressable onPress={() => router.back()} style={styles.back}><Ionicons name="arrow-back" size={20} color={colors.primary} /></Pressable>
          <View style={{ flex: 1 }}><Text style={styles.title}>Gift Box Builder</Text><Text style={styles.subtitle}>Build a complete personalised gift, your way.</Text></View>
        </View>
        <View style={styles.note}><Ionicons name="gift-outline" size={22} color={colors.primary} /><Text style={styles.noteText}>Select a gift box, add greeting cards, stationery, wrapping paper and ribbons.</Text></View>
        {GROUPS.map((group) => {
          const groupProducts = giftItems.filter((p) => p.categoryId === group.id);
          if (!groupProducts.length) return null;
          return <View key={group.id}>
            <Text style={styles.section}>{group.title}</Text>
            <View style={styles.grid}>
              {groupProducts.map((p) => {
                const checked = selected.includes(p.id);
                return <Pressable key={p.id} onPress={() => toggle(p.id)} style={[styles.item, checked && styles.itemSelected]}>
                  <AppImage assetId={`img-${p.id}`} style={styles.itemImage} />
                  <View style={styles.itemBottom}>
                    <Text style={styles.itemName} numberOfLines={2}>{p.name}</Text>
                    <Text style={styles.itemPrice}>{formatPrice(p.price)}</Text>
                    <View style={styles.selectRow}><Text style={styles.selectText}>{checked ? 'Selected' : 'Add to gift'}</Text><Ionicons name={checked ? 'checkbox' : 'square-outline'} size={21} color={colors.primary} /></View>
                  </View>
                </Pressable>;
              })}
            </View>
          </View>;
        })}
        <Text style={styles.section}>Gift details</Text>
        <TextInput value={recipient} onChangeText={setRecipient} placeholder="Recipient name (optional)" style={styles.input} placeholderTextColor={colors.textSecondary} />
        <TextInput value={message} onChangeText={setMessage} placeholder="Write a gift message..." multiline style={[styles.input, styles.message]} placeholderTextColor={colors.textSecondary} />
        <Pressable onPress={() => setWrap((v) => !v)} style={styles.wrapRow}><Ionicons name={wrap ? 'checkbox' : 'square-outline'} size={21} color={colors.primary} /><Text style={styles.wrapText}>Include wrapping add-on (+ Rs. 180)</Text></Pressable>
        <View style={styles.totalBox}><Text style={styles.totalLabel}>Selected items total</Text><Text style={styles.total}>{formatPrice(total + (wrap && selected.length ? 180 : 0))}</Text><Text style={styles.small}>{selected.length} item(s) selected · A gift box is required</Text></View>
        <Pressable style={styles.addBtn} onPress={addBox}><Text style={styles.addText}>Add gift to cart</Text><Ionicons name="cart-outline" size={18} color={colors.white} /></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:colors.background},content:{padding:spacing.lg,paddingBottom:40},heading:{flexDirection:'row',alignItems:'center',gap:spacing.md,marginBottom:spacing.lg},back:{width:40,height:40,borderRadius:20,alignItems:'center',justifyContent:'center',backgroundColor:colors.card,borderWidth:1,borderColor:colors.border},title:{fontSize:21,fontWeight:'800',color:colors.primary},subtitle:{fontSize:12,color:colors.textSecondary,marginTop:3},note:{flexDirection:'row',alignItems:'center',gap:10,padding:14,backgroundColor:'#EAE2D5',borderRadius:radii.lg},noteText:{flex:1,fontSize:12,lineHeight:18,color:colors.primary},section:{fontSize:16,fontWeight:'800',color:colors.primary,marginTop:22,marginBottom:10},grid:{flexDirection:'row',flexWrap:'wrap',gap:10},item:{width:'48%',backgroundColor:colors.card,borderWidth:1,borderColor:colors.border,borderRadius:radii.md,overflow:'hidden'},itemSelected:{borderColor:colors.primary,backgroundColor:'#F0E9DC'},itemImage:{height:116,borderRadius:0},itemBottom:{padding:9},itemName:{fontSize:12,lineHeight:16,fontWeight:'700',color:colors.text,minHeight:32},itemPrice:{fontSize:12,fontWeight:'800',color:colors.primary,marginTop:4},selectRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:7},selectText:{fontSize:11,color:colors.primary,fontWeight:'700'},input:{backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,borderRadius:radii.md,padding:12,color:colors.text,marginBottom:10},message:{minHeight:78,textAlignVertical:'top'},wrapRow:{flexDirection:'row',alignItems:'center',gap:9,marginTop:4},wrapText:{fontSize:12,fontWeight:'700',color:colors.text},totalBox:{marginTop:20,padding:16,backgroundColor:colors.card,borderRadius:radii.lg,borderWidth:1,borderColor:colors.border},totalLabel:{fontSize:12,color:colors.textSecondary,fontWeight:'700'},total:{fontSize:24,color:colors.primary,fontWeight:'900',marginTop:4},small:{fontSize:11,color:colors.textSecondary,marginTop:4},addBtn:{flexDirection:'row',justifyContent:'center',alignItems:'center',gap:8,padding:15,marginTop:16,borderRadius:radii.pill,backgroundColor:colors.primary},addText:{color:colors.white,fontWeight:'800',fontSize:13}
});
