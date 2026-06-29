import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter, useSearchParams } from 'expo-router';
import { supabase } from '../src/lib/supabase';
import type { ProductsRow, RequestsRow } from '../src/types/database';

export default function RequestScreen() {
  const params = useSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState<ProductsRow | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const productId = params.productId as string;
  const months = Number(params.months ?? 12);
  const downPaymentUsd = Number(params.downPaymentUsd ?? 0);
  const finalPriceUsd = Number(params.finalPriceUsd ?? 0);
  const monthlyPaymentUsd = Number(((finalPriceUsd - downPaymentUsd) / months).toFixed(2));

  const summaryText = useMemo(() => {
    if (!product) return '';
    return `طلب تمويل ${product.name} لمدة ${months} شهرًا، دفعة أولى ${downPaymentUsd}$، القسط ${monthlyPaymentUsd}$`;
  }, [product, months, downPaymentUsd, monthlyPaymentUsd]);

  useEffect(() => {
    async function loadProduct() {
      if (!productId) return;
      const { data, error } = await supabase.from('products').select('id, name, price_usd, image_url').eq('id', productId).single();
      if (error) {
        setErrorMessage(error.message);
      } else {
        setProduct(data as ProductsRow);
      }
    }
    loadProduct();
  }, [productId]);

  const handleSubmit = async () => {
    if (!productId) return;
    setStatus('sending');
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;
    if (!userId) {
      setStatus('error');
      setErrorMessage('يرجى تسجيل الدخول أولاً.');
      return;
    }

    const request: Omit<RequestsRow, 'id'> = {
      customer_id: userId,
      product_id: productId,
      duration_months: months,
      down_payment_usd: downPaymentUsd,
      total_price_usd: finalPriceUsd,
      monthly_payment_usd: monthlyPaymentUsd,
      status: 'pending',
    };

    const { error } = await supabase.from('requests').insert(request);
    if (error) {
      setStatus('error');
      setErrorMessage(error.message);
      return;
    }

    setStatus('success');
    Alert.alert('تم إرسال الطلب', 'سوف يتم مراجعة طلبك خلال 24 ساعة.', [
      { text: 'حسناً', onPress: () => router.replace('/') },
    ]);
  };

  if (!productId) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>لم يتم تحديد المنتج.</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{errorMessage}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>طلب التقسيط</Text>
      <Text style={styles.subtitle}>{summaryText}</Text>
      {!product ? (
        <ActivityIndicator size="large" color="#b8860b" style={styles.centered} />
      ) : (
        <View style={styles.detailCard}>
          <Text style={styles.label}>المنتج</Text>
          <Text style={styles.value}>{product.name}</Text>
          <Text style={styles.label}>السعر الأصلي</Text>
          <Text style={styles.value}>${product.price_usd.toFixed(2)}</Text>
          <Text style={styles.label}>المدة</Text>
          <Text style={styles.value}>{months} شهراً</Text>
          <Text style={styles.label}>الدفعة الأولى</Text>
          <Text style={styles.value}>${downPaymentUsd.toFixed(2)}</Text>
          <Text style={styles.label}>القسط الشهري</Text>
          <Text style={styles.value}>${monthlyPaymentUsd.toFixed(2)}</Text>
        </View>
      )}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={status === 'sending'}>
        <Text style={styles.submitText}>{status === 'sending' ? 'جاري الإرسال...' : 'تأكيد الطلب'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  subtitle: { color: '#555', marginBottom: 18 },
  detailCard: { backgroundColor: '#f9f4ec', padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#f2e0b6', marginBottom: 22 },
  label: { color: '#777', marginTop: 12 },
  value: { fontSize: 16, fontWeight: '700', marginTop: 6 },
  submitButton: { backgroundColor: '#b8860b', paddingVertical: 16, borderRadius: 16, alignItems: 'center' },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  errorText: { color: '#a00', fontSize: 16 },
});
