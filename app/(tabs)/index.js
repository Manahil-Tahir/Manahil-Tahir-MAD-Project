
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import AnimatedPressable from '../../components/AnimatedPressable';
import FadeInView from '../../components/FadeInView';
import KitCard from '../../components/KitCard';
import ProductCard from '../../components/ProductCard';
import SectionHeader from '../../components/SectionHeader';
import TutorialCard from '../../components/TutorialCard';

import PromotionalCarousel from '../../components/home/PromotionalCarousel';

import { colors, radii, shadows, spacing } from '../../constants/theme';

import { getCategory, homeCategoryIds } from '../../data/categories';

import * as productsData from '../../data/products';

import { kits } from '../../data/kits';
import { tutorials } from '../../data/tutorials';

import { useSplash } from '../../context/SplashContext';
import { intro } from '../../services/introState';

const {
  getFeaturedProducts,
  getDailyDeals,
  studentDiscount
} = productsData;

const getNew = () =>
  productsData.getNewArrivals?.() ??
  [...(getFeaturedProducts() || [])].slice(0, 8);


export default function HomeScreen() {

  const router = useRouter();

  const { width } = useWindowDimensions();

  const { revealed } = useSplash();

  const [introPlayed, setIntroPlayed] = useState(
    Boolean(intro.homePlayed)
  );


  // =====================================
  // HOME SCREEN DATA
  // =====================================

  const categories = homeCategoryIds
    .slice(0, 6)
    .map((id) => getCategory(id))
    .filter(Boolean);

  const featuredProducts = getFeaturedProducts() || [];

  const dailyDeals = getDailyDeals?.() || [];

  const newArrivals = getNew();

  const cardGap = spacing?.md ?? 12;

  const horizontalPadding = spacing?.lg ?? 20;

  const availableWidth = width - horizontalPadding * 2;

  const categoryWidth =
    (availableWidth - cardGap * 2) / 3;

  const productWidth =
    Math.min(availableWidth * 0.47, 220);

  const tutorialWidth =
    Math.min(availableWidth * 0.68, 290);

  const kitWidth =
    Math.min(availableWidth * 0.68, 290);


  // =====================================
  // INTRO ANIMATION
  // =====================================

  useEffect(() => {

    if (revealed && !introPlayed) {

      intro.homePlayed = true;

      setIntroPlayed(true);

    }

  }, [revealed, introPlayed]);


  // =====================================
  // NAVIGATION FUNCTIONS
  // =====================================

  const openCategory = (category) => {

    if (!category) return;

    router.push({
      pathname: '/store',
      params: { category: category.id }
    });

  };


  const openProduct = (product) => {

    if (!product) return;

    if (product.id) {

      router.push({
        pathname: '/product/[id]',
        params: { id: String(product.id) }
      });

    } else {

      router.push('/store');

    }

  };


  const openStore = () => router.push('/store');


  const openTutorial = (tutorial) => {

    if (tutorial?.id) {

      router.push({
        pathname: '/tutorial/[id]',
        params: { id: String(tutorial.id) }
      });

    } else {

      router.push('/create');

    }

  };


  const openKit = (kit) => {

    if (kit?.id) {

      router.push({
        pathname: '/kit/[id]',
        params: { id: String(kit.id) }
      });

    } else {

      router.push('/store');

    }

  };


  // =====================================
  // PRODUCT ROW
  // =====================================

  const renderProductRow = (
    list,
    delay,
    title,
    subtitle,
    actionLabel = 'View all'
  ) => {

    if (!list || list.length === 0) return null;

    return (

      <FadeInView
        play={revealed}
        skip={introPlayed}
        delay={delay}
        offsetY={14}
      >

        <View style={styles.section}>

          <SectionHeader
            title={title}
            actionLabel={actionLabel}
            onAction={openStore}
          />

          {subtitle ? (
            <Text style={styles.sectionSubtitle}>
              {subtitle}
            </Text>
          ) : null}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >

            {list.map((product, index) => (

              <View
                key={String(product.id ?? index)}
                style={{ width: productWidth }}
              >

                <ProductCard
                  product={product}
                  width={productWidth}
                  onPress={() => openProduct(product)}
                />

              </View>

            ))}

          </ScrollView>

        </View>

      </FadeInView>

    );

  };


  // =====================================
  // HOME SCREEN UI
  // =====================================

  return (

    <SafeAreaView style={styles.safe} edges={[]}>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* WELCOME */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={80}
          offsetY={12}
          fromScale={0.98}
        >

          <View style={styles.welcome}>

            <Text style={styles.welcomeEyebrow}>
              YOUR CREATIVE CORNER
            </Text>

            <Text style={styles.welcomeTitle}>
              Make something{'\n'}
              <Text style={styles.welcomeHighlight}>
                wonderful.
              </Text>
            </Text>

            <Text style={styles.welcomeSub}>
              Find your next favourite stationery and craft essentials.
            </Text>

          </View>

        </FadeInView>


        {/* PROMOTIONAL CAROUSEL */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={200}
          offsetY={14}
          fromScale={0.98}
        >

          <View style={styles.carouselWrap}>

            <PromotionalCarousel
              onShopNow={openStore}
              onPress={openStore}
            />

          </View>

        </FadeInView>


        {/* CATEGORIES */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={260}
          offsetY={14}
        >

          <View style={styles.section}>

            <SectionHeader
              title="Shop by Category"
              actionLabel="See all"
              onAction={() => router.push('/categories')}
            />

            <View style={styles.categoryGrid}>

              {categories.map((category) => (

                <AnimatedPressable
                  key={String(category.id)}
                  onPress={() => openCategory(category)}
                  style={[
                    styles.categoryCard,
                    { width: categoryWidth }
                  ]}
                >

                  <View style={styles.categoryIconWrap}>

                    <Ionicons
                      name={category.icon || 'pencil-outline'}
                      size={24}
                      color={colors?.navy ?? '#20344D'}
                    />

                  </View>

                  <Text
                    style={styles.categoryName}
                    numberOfLines={2}
                  >
                    {category.name || category.title || category.label}
                  </Text>

                </AnimatedPressable>

              ))}

            </View>

          </View>

        </FadeInView>


        {/* DAILY DEALS */}

        {renderProductRow(
          dailyDeals,
          300,
          'Daily Deals',
          'Limited-time prices on selected stationery.'
        )}


        {/* NEW ARRIVALS */}

        {renderProductRow(
          newArrivals,
          320,
          'New Arrivals',
          'Fresh stationery, just landed.'
        )}


        {/* FEATURED PRODUCTS */}

        {renderProductRow(
          featuredProducts,
          350,
          'Featured Stationery',
          'Hand-picked favourites for your desk.'
        )}


        {/* TUTORIALS */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={400}
          offsetY={14}
        >

          <View style={styles.section}>

            <SectionHeader
              title="Get Inspired"
              actionLabel="Explore"
              onAction={() => router.push('/create')}
            />

            <Text style={styles.sectionSubtitle}>
              Easy ideas to turn simple supplies into something special.
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >

              {tutorials.map((tutorial, index) => (

                <View
                  key={String(tutorial.id ?? index)}
                  style={{ width: tutorialWidth }}
                >

                  <TutorialCard
                    tutorial={tutorial}
                    width={tutorialWidth}
                    onPress={() => openTutorial(tutorial)}
                  />

                </View>

              ))}

            </ScrollView>

          </View>

        </FadeInView>


        {/* DIY CRAFT KITS */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={440}
          offsetY={14}
        >

          <View style={styles.section}>

            <SectionHeader
              title="DIY Craft Kits"
              actionLabel="View all"
              onAction={openStore}
            />

            <Text style={styles.sectionSubtitle}>
              Everything you need to start creating.
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >

              {kits.map((kit, index) => (

                <View
                  key={String(kit.id ?? index)}
                  style={{ width: kitWidth }}
                >

                  <KitCard
                    kit={kit}
                    width={kitWidth}
                    onPress={() => openKit(kit)}
                  />

                </View>

              ))}

            </ScrollView>

          </View>

        </FadeInView>


        {/* GIFT BOX BUILDER */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={480}
          offsetY={14}
        >

          <AnimatedPressable
            onPress={() => router.push('/gift-box-builder')}
            style={styles.giftBuilderCard}
          >

            <View style={styles.giftIcon}>

              <Ionicons
                name="gift-outline"
                size={27}
                color={colors.navy ?? '#20344D'}
              />

            </View>

            <View style={{ flex: 1 }}>

              <Text style={styles.giftEyebrow}>
                MAKE IT PERSONAL
              </Text>

              <Text style={styles.giftTitle}>
                Build Your Gift Box
              </Text>

              <Text style={styles.giftSub}>
                Choose stationery, add a note and create a thoughtful gift.
              </Text>

            </View>

            <Ionicons
              name="arrow-forward-circle"
              size={27}
              color={colors.navy ?? '#20344D'}
            />

          </AnimatedPressable>

        </FadeInView>


        {/* STUDENT DISCOUNT */}

        <FadeInView
          play={revealed}
          skip={introPlayed}
          delay={500}
          offsetY={14}
        >

          <AnimatedPressable
            onPress={openStore}
            style={styles.studentCard}
          >

            <View style={styles.studentIconWrap}>

              <Ionicons
                name="school-outline"
                size={28}
                color={colors?.navy ?? '#20344D'}
              />

            </View>

            <View style={styles.studentTextWrap}>

              <Text style={styles.studentEyebrow}>
                MADE FOR STUDENTS
              </Text>

              <Text style={styles.studentTitle}>
                {studentDiscount?.title ||
                  'A little extra for your creativity'}
              </Text>

              <Text style={styles.studentDescription}>
                {studentDiscount?.description ||
                  'Discover stationery essentials and creative supplies at student-friendly prices.'}
              </Text>

              <View style={styles.studentButton}>

                <Text style={styles.studentButtonText}>
                  Explore collection
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={16}
                  color="#FFFFFF"
                />

              </View>

            </View>

            <Ionicons
              name="sparkles-outline"
              size={22}
              color={colors?.navy ?? '#20344D'}
              style={styles.studentSparkle}
            />

          </AnimatedPressable>

        </FadeInView>


        <View style={styles.bottomSpace} />

      </ScrollView>

    </SafeAreaView>

  );

}


// =====================================
// STYLES
// =====================================

const styles = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: colors?.background ?? '#F5F0E7'
  },

  scroll: {
    flex: 1
  },

  content: {
    paddingBottom: 28
  },

// WELCOME

  welcome: {
    paddingHorizontal: spacing?.lg ?? 20,
    paddingTop: 24,
    paddingBottom: 18,
  },

  welcomeEyebrow: {
    color: colors?.muted ?? '#777B84',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 10,
  },

  welcomeTitle: {
    color: colors?.navy ?? '#20344D',
    fontSize: 32,
    lineHeight: 39,
    fontWeight: '800',
    letterSpacing: -0.7,
  },

  welcomeHighlight: {
    color: colors?.accent ?? '#B58A59'
  },

  welcomeSub: {
    color: colors?.textSecondary ?? '#686B70',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
    maxWidth: 310,
  },


  // CAROUSEL AND SECTIONS

  carouselWrap: {
    marginBottom: 10
  },

  section: {
    marginTop: 22
  },

  sectionSubtitle: {
    color: colors?.textSecondary ?? '#686B70',
    fontSize: 13,
    lineHeight: 19,
    paddingHorizontal: spacing?.lg ?? 20,
    marginTop: -4,
    marginBottom: 14,
  },


  // CATEGORIES

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: spacing?.lg ?? 20,
    rowGap: spacing?.md ?? 12,
    marginTop: 14,
  },

  categoryCard: {
    backgroundColor: colors?.surface ?? '#E8E0D2',
    borderRadius: radii?.lg ?? 18,
    borderWidth: 1,
    borderColor: colors?.border ?? '#D8CFBF',
    paddingVertical: 15,
    paddingHorizontal: 8,
    height: 116,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  categoryIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#F7F3EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  categoryName: {
    color: colors?.navy ?? '#20344D',
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '700',
    textAlign: 'center',
  },


  // HORIZONTAL LIST

  horizontalList: {
    paddingHorizontal: spacing?.lg ?? 20,
    paddingTop: 12,
    paddingBottom: 6,
    gap: spacing?.md ?? 12,
  },


  // GIFT BOX

  giftBuilderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: spacing?.lg ?? 20,
    marginTop: 22,
    padding: 16,
    borderRadius: radii?.xl ?? 22,
    backgroundColor: '#E8DFD0',
    borderWidth: 1,
    borderColor: colors?.border ?? '#D8CFBF',
  },

  giftIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F7F3EC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  giftEyebrow: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: colors?.muted ?? '#777B84',
  },

  giftTitle: {
    color: colors?.navy ?? '#20344D',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 3,
  },

  giftSub: {
    color: colors?.textSecondary ?? '#686B70',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },


  // STUDENT DISCOUNT

  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors?.surface ?? '#E8E0D2',
    marginHorizontal: spacing?.lg ?? 20,
    marginTop: 28,
    padding: 18,
    borderRadius: radii?.xl ?? 22,
    borderWidth: 1,
    borderColor: colors?.border ?? '#D8CFBF',
    overflow: 'hidden',
    ...shadows?.card,
  },

  studentIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F7F3EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  studentTextWrap: {
    flex: 1,
    paddingRight: 6
  },

  studentEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: colors?.muted ?? '#777B84',
    marginBottom: 6,
  },

  studentTitle: {
    color: colors?.navy ?? '#20344D',
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '800',
  },

  studentDescription: {
    color: colors?.textSecondary ?? '#686B70',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },

  studentButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: colors?.navy ?? '#20344D',
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 10,
    marginTop: 12,
  },

  studentButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  studentSparkle: {
    position: 'absolute',
    right: 13,
    top: 12
  },

  bottomSpace: {
    height: 24
  },

});
