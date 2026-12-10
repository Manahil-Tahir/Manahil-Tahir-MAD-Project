import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile as updateAuthProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';
import { useProfile } from '../context/ProfileContext';
import { colors, radii, spacing } from '../constants/theme';

export default function AccountScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useProfile();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState(profile.name || '');
  const [email, setEmail] = useState(auth.currentUser?.email || profile.email || '');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const saveAccountRecord = async (user) => {
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email || email,
      displayName: user.displayName || name || '',
      updatedAt: serverTimestamp(),
    }, { merge: true });
  };

  const submit = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) return Alert.alert('Missing details', 'Please enter your email and password.');
    if (password.length < 6) return Alert.alert('Password too short', 'Use at least 6 characters.');
    if (mode === 'signup' && !name.trim()) return Alert.alert('Name required', 'Please enter your name.');
    setBusy(true);
    try {
      let credential;
      if (mode === 'signup') {
        credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        await updateAuthProfile(credential.user, { displayName: name.trim() });
        await updateProfile({ name: name.trim(), email: cleanEmail });
      } else {
        credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      }
      await saveAccountRecord(credential.user);
      Alert.alert('Account ready', 'You are signed in. Your Craftora data will now sync to this Firebase account.');
      router.back();
    } catch (error) {
      const messages = {
        'auth/email-already-in-use': 'This email already has an account. Please log in.',
        'auth/invalid-credential': 'Email or password is incorrect.',
        'auth/weak-password': 'Please choose a stronger password.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/network-request-failed': 'Network issue. Please check your internet connection.',
      };
      Alert.alert('Could not continue', messages[error.code] || error.message || 'Please try again.');
    } finally { setBusy(false); }
  };

  const logout = async () => {
    try { await signOut(auth); Alert.alert('Signed out', 'You have been signed out of Craftora.'); router.back(); }
    catch (error) { Alert.alert('Sign out failed', error.message); }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.wrap} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>‹  Back</Text></Pressable>
        <View style={styles.card}>
          <Text style={styles.brand}>CRAFTORA</Text>
          <Text style={styles.title}>{auth.currentUser ? 'Your account' : mode === 'signup' ? 'Create your account' : 'Welcome back'}</Text>
          <Text style={styles.subtitle}>{auth.currentUser ? 'Your account is connected to Craftora cloud sync.' : 'Sign in to keep your shopping details and orders connected across devices.'}</Text>
          {auth.currentUser ? <>
            <View style={styles.accountInfo}><Text style={styles.infoLabel}>SIGNED IN AS</Text><Text style={styles.infoValue}>{auth.currentUser.email}</Text><Text style={styles.infoHint}>Cart, wishlist, profile, preferences and orders sync when you make changes.</Text></View>
            <Pressable style={styles.primary} onPress={logout}><Text style={styles.primaryText}>Sign out</Text></Pressable>
          </> : <>
            {mode === 'signup' && <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor="#928B82" style={styles.input} />}
            <TextInput value={email} onChangeText={setEmail} placeholder="Email address" autoCapitalize="none" keyboardType="email-address" placeholderTextColor="#928B82" style={styles.input} />
            <TextInput value={password} onChangeText={setPassword} placeholder="Password (minimum 6 characters)" secureTextEntry placeholderTextColor="#928B82" style={styles.input} />
            <Pressable style={[styles.primary, busy && { opacity: 0.65 }]} disabled={busy} onPress={submit}>{busy ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryText}>{mode === 'signup' ? 'Create account' : 'Log in'}</Text>}</Pressable>
            <Pressable onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')} style={styles.switch}><Text style={styles.switchText}>{mode === 'signup' ? 'Already have an account? Log in' : 'New to Craftora? Create an account'}</Text></Pressable>
          </>}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe:{flex:1,backgroundColor:colors.background},wrap:{flex:1,padding:spacing.lg},back:{color:colors.primary,fontSize:16,fontWeight:'700',paddingVertical:12},card:{marginTop:spacing.xl,backgroundColor:colors.card,borderRadius:radii.xl,padding:spacing.lg,borderWidth:1,borderColor:colors.border},brand:{fontSize:12,letterSpacing:4,fontWeight:'800',color:colors.secondary},title:{fontSize:25,fontWeight:'800',color:colors.text,marginTop:12},subtitle:{fontSize:13,lineHeight:20,color:colors.textSecondary,marginTop:8,marginBottom:20},input:{backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,borderRadius:radii.md,padding:14,color:colors.text,marginBottom:12},primary:{backgroundColor:colors.primary,borderRadius:radii.pill,padding:15,alignItems:'center',marginTop:8,minHeight:50,justifyContent:'center'},primaryText:{color:'#FFFFFF',fontWeight:'800',fontSize:14},switch:{padding:15,alignItems:'center'},switchText:{color:colors.primary,fontWeight:'700',fontSize:13},accountInfo:{padding:15,backgroundColor:colors.background,borderRadius:radii.md,marginBottom:12},infoLabel:{fontSize:10,letterSpacing:1.5,fontWeight:'800',color:colors.secondary},infoValue:{fontSize:15,fontWeight:'700',color:colors.text,marginTop:6},infoHint:{fontSize:12,lineHeight:18,color:colors.textSecondary,marginTop:8}});
