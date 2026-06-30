import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSearchParams, useRouter } from 'expo-router';
import { supabase } from '../../src/lib/supabase';

export default function Verify() {
  const params = useSearchParams();
  const router = useRouter();
  const [phone, setPhone] = useState((params.phone as string) ?? '+963');
  const [code, setCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    setPhone((params.phone as string) ?? '+963');
  }, [params.phone]);

  const handleVerifyOtp = async () => {
    if (!phone || !code) {
      return Alert.alert('تنبيه', 'يرجى إدخال رقم الهاتف والرمز.');
    }

    setLoading(true);
    const { data, error } = await supabase.auth.verifyOtp({ phone, token: code, type: 'sms' });
    setLoading(false);

    if (error) {
      return Alert.alert('فشل التحقق', error.message);
    }

    setVerified(true);
    Alert.alert('تم التحقق', 'أدخل بياناتك لتأكيد الحساب.');
  };

  const handleCreateCustomer = async () => {
    if (!fullName.trim()) {
      return Alert.alert('تنبيه', 'يرجى إدخال الاسم الكامل.');
    }

    setLoading(true);
    const { data, error: userError } = await supabase.auth.getUser();
    const userId = data.user?.id;

    if (userError || !userId) {
      setLoading(false);
      return Alert.alert('خطأ', 'لم يتم العثور على المستخدم بعد التحقق.');
    }

    const { error } = await supabase.from('customers').upsert(
      {
        id: userId,
        phone,
        full_name: fullName.trim(),
        credit_tier: 'bronze',
        risk_coefficient: 1.05,
      },
      { onConflict: 'id' },
    );

    setLoading(false);

    if (error) {
      return Alert.alert('فشل حفظ الحساب', error.message);
    }

    router.replace('/');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <Text style={styles.title}>تفعيل الحساب</Text>
      <Text style={styles.description}>أدخل رمز SMS المرسل إلى رقم الهاتف الخاص بك.</Text>
      <TextInput style={styles.input} value={phone} editable={false} placeholder="+963" placeholderTextColor="#999" />
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={(value) => setCode(value.replace(/[^0-9]/g, ''))}
        keyboardType="number-pad"
        placeholder="رمز التحقق"
        placeholderTextColor="#999"
      />
      <TouchableOpacity style={styles.button} onPress={handleVerifyOtp} disabled={loading || verified}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>تحقق الرمز</Text>}
      </TouchableOpacity>
      {verified && (
        <View style={{ marginTop: 24 }}>
          <Text style={styles.sectionTitle}>معلومات العميل</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="الاسم الكامل"
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.button} onPress={handleCreateCustomer} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>إنشاء حساب العميل</Text>}
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  description: { fontSize: 15, color: '#555', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
  },
  button: { backgroundColor: '#b8860b', padding: 16, borderRadius: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
