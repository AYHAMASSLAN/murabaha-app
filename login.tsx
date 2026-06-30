import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { supabase } from '../../src/lib/supabase';
import { useRouter } from 'expo-router';

export default function Login() {
  const [phone, setPhone] = useState('+963');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSendOtp = async () => {
    if (!phone || phone.length < 7) {
      return Alert.alert('تنبيه', 'يرجى إدخال رقم هاتف صالح.');
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ phone });
    setLoading(false);

    if (error) {
      Alert.alert('فشل إرسال الرمز', error.message);
      return;
    }

    router.push('/(auth)/verify?phone=' + encodeURIComponent(phone));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <Text style={styles.title}>تسجيل دخول برقم الهاتف</Text>
      <Text style={styles.description}>أدخل رقم الهاتف لاستلام رمز التحقق عبر OTP.</Text>
      <TextInput
        style={styles.input}
        value={phone}
        keyboardType="phone-pad"
        onChangeText={(value) => setPhone(value.replace(/[^0-9+]/g, ''))}
        placeholder="+963 9xxxxxxxx"
        placeholderTextColor="#999"
      />
      <TouchableOpacity style={styles.button} onPress={handleSendOtp} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>إرسال رمز التحقق</Text>}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  description: { fontSize: 15, color: '#555', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 16,
    padding: 14,
    marginBottom: 18,
    fontSize: 16,
  },
  button: { backgroundColor: '#b8860b', padding: 16, borderRadius: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
