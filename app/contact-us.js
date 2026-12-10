import { useState } from 'react';
import { Alert, ScrollView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii } from '../constants/theme';

export default function ContactUsScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const submit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Missing details', 'Please fill in your name, email and message.');
      return;
    }
    Alert.alert('Message prepared', 'Thanks for contacting Craftora. This demo stores no messages or sends email until a support service is connected.');
    setMessage('');
  };
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: 'Contact Us' }} />
      <View style={styles.hero}>
        <View style={styles.icon}><Ionicons name="chatbubble-ellipses-outline" size={28} color={colors.primary} /></View>
        <Text style={styles.title}>We'd love to hear from you</Text>
        <Text style={styles.sub}>Questions about products, kits or your order? Send us a message.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Your name</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Enter your name" style={styles.input} />
        <Text style={styles.label}>Email address</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" style={styles.input} />
        <Text style={styles.label}>Message</Text>
        <TextInput value={message} onChangeText={setMessage} placeholder="How can we help?" multiline textAlignVertical="top" style={[styles.input, styles.message]} />
        <Pressable onPress={submit} style={styles.button}><Text style={styles.buttonText}>Send message</Text><Ionicons name="arrow-forward" size={17} color="#fff" /></Pressable>
      </View>
      <Text style={styles.note}>Craftora is a student project. Connect an email or support backend to receive real messages.</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 48 },
  hero: { alignItems: 'center', paddingVertical: spacing.xl },
  icon: { width: 64, height: 64, borderRadius: 22, backgroundColor: '#E8DFD0', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  title: { color: colors.primary, fontSize: 22, fontWeight: '800', textAlign: 'center' },
  sub: { color: colors.textSecondary, fontSize: 13, textAlign: 'center', lineHeight: 20, marginTop: 8 },
  card: { backgroundColor: colors.card, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  label: { color: colors.text, fontSize: 12, fontWeight: '800', marginBottom: 6, marginTop: 12 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, backgroundColor: colors.background, padding: 12, color: colors.text, fontSize: 14 },
  message: { minHeight: 120 },
  button: { backgroundColor: colors.primary, borderRadius: radii.pill, padding: 15, marginTop: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  note: { color: colors.textSecondary, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 16 },
});
