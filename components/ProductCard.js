import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadows, spacing, typography } from '../constants/theme';
import { formatPrice } from '../services/cartLogic';
import AnimatedPressable from './AnimatedPressable';
import AnimatedHeart from './AnimatedHeart';
import AppImage from './AppImage';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, onPress, width }) {
  const { addToCart } = useCart();
  const { has, toggle } = useWishlist();
  const assetId = `img-${product.id}`;
  const inStock = product.stock > 0;
  const liked = has(product.id);
  const stop = (event) => event?.stopPropagation?.();
  const add = (event) => {
    stop(event);
    if (!inStock) return;
    const result = addToCart(product.id, 1);
    if (result.added) Alert.alert('Added to bag', `${product.name} has been added to your bag.`);
    else Alert.alert('Unavailable', 'This item could not be added to your bag.');
  };
  const favourite = (event) => { stop(event); toggle(product.id); };
  return (
    <AnimatedPressable onPress={onPress} style={({ pressed }) => [styles.card, width ? { width } : null, pressed && styles.pressed]}>
      <View style={styles.imageWrap}>
        <AppImage assetId={assetId} style={styles.image} />
        <Pressable accessibilityRole="button" accessibilityLabel={liked ? 'Remove from wishlist' : 'Add to wishlist'} onPress={favourite} style={styles.heartButton}>
          <AnimatedHeart liked={liked} size={19} />
        </Pressable>
      </View>
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <View style={styles.priceRow}><Text style={styles.price}>{formatPrice(product.price)}</Text>{product.originalPrice ? <Text style={styles.oldPrice}>{formatPrice(product.originalPrice)}</Text> : null}</View>
        <Text style={[styles.stock, { color: inStock ? colors.success : colors.danger }]}>{inStock ? 'In stock' : 'Out of stock'}</Text>
        <Pressable accessibilityRole="button" disabled={!inStock} onPress={add} style={({ pressed }) => [styles.addButton, !inStock && styles.disabledButton, pressed && inStock && styles.addPressed]}>
          <Ionicons name="bag-add-outline" size={16} color={colors.white} />
          <Text style={styles.addText}>{inStock ? 'Add to Bag' : 'Out of Stock'}</Text>
        </Pressable>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card:{backgroundColor:colors.card,borderRadius:radii.lg,borderWidth:1,borderColor:colors.border,overflow:'hidden',...shadows.card},
  pressed:{opacity:0.88},imageWrap:{position:'relative'},image:{height:130,borderRadius:0},heartButton:{position:'absolute',top:9,right:9,width:34,height:34,borderRadius:17,backgroundColor:'rgba(255,255,255,0.96)',alignItems:'center',justifyContent:'center',...shadows.card},
  body:{padding:spacing.md},name:{fontSize:13,fontWeight:'600',color:colors.text,minHeight:34},priceRow:{flexDirection:'row',alignItems:'center',flexWrap:'wrap',gap:7,marginTop:spacing.xs},price:{...typography.price},oldPrice:{color:colors.textSecondary,fontSize:11,textDecorationLine:'line-through'},stock:{fontSize:11,fontWeight:'600',marginTop:2},
  addButton:{marginTop:10,backgroundColor:colors.primary,borderRadius:radii.pill,minHeight:37,paddingHorizontal:10,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7},addText:{color:colors.white,fontSize:12,fontWeight:'800'},disabledButton:{backgroundColor:colors.textSecondary},addPressed:{opacity:0.78,transform:[{scale:0.98}]}
});
