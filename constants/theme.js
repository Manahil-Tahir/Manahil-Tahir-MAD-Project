export const colors = {
  primary: '#183153',
  secondary: '#28466B',
  background: '#F2E9D8',
  card: '#FAF6EE',
  white: '#FFFFFF',
  border: '#D9CCB8',
  text: '#183153',
  textSecondary: '#6D7480',
  success: '#2E7D5B',
  danger: '#B3402F',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radii = { sm: 8, md: 12, lg: 16, xl: 24, pill: 999 };

export const typography = {
  brand: { fontSize: 28, fontWeight: '800', letterSpacing: 0.5, color: colors.primary },
  tagline: { fontSize: 12, fontWeight: '500', letterSpacing: 1, color: colors.textSecondary },
  h1: { fontSize: 24, fontWeight: '700', color: colors.text },
  h2: { fontSize: 18, fontWeight: '700', color: colors.text },
  body: { fontSize: 14, fontWeight: '400', color: colors.text },
  caption: { fontSize: 12, fontWeight: '400', color: colors.textSecondary },
  price: { fontSize: 16, fontWeight: '700', color: colors.primary },
};

export const shadows = {
  card: {
    shadowColor: '#183153',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
};

export const brand = {
  name: 'Craftora',
  tagline: 'Shop It. Create It. Love It.',
  currency: 'Rs.',
};

export default { colors, spacing, radii, typography, shadows, brand };
