import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSearchParams, useRouter } from 'expo-router';
import Slider from '@react-native-community/slider';
import { supabase } from '../src/lib/supabase';
import { exchangeRateCache } from '../src/lib/storage';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { CustomersRow, ProductsRow } from '../src/types/database';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const HARD_CODED_RATE = 10000;
const durationLabels = ['3 أشهر', '6 أشهر', '9 أشهر', '12 شهر', '15 شهر', '18 شهر'];

export default function Calculator() {
  const [products, setProducts] = useState<ProductsRow[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [months, setMonths] = useState(12);
  const [downPercent, setDownPercent] = useState(30);
  const [customer, setCustomer] = useState<CustomersRow | null>(null);
  const [exchangeRate, setExchangeRate] = useState(HARD_CODED_RATE);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const router = useRouter();
  const params = useSearchParams();
  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0] ?? null;

  const resultVisible = useSharedValue(0);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [productsResponse, sessionResponse] = await Promise.all([
        supabase.from('products').select('id, name, price_usd, image_url').order('name', { ascending: true }),
        supabase.auth.getUser(),
      ]);

      if (productsResponse.error) {
        setAuthError(productsResponse.error.message);
      } else if (productsResponse.data) {
        setProducts(productsResponse.data as ProductsRow[]);
        setSelectedProductId((params.productId as string) || (productsResponse.data[0]?.id ?? ''));
      }

      if (sessionResponse.error) {
        setAuthError(sessionResponse.error.message);
      } else if (sessionResponse.data.user) {
        const { data: customerResponse, error: customerError } = await supabase
          .from('customers')
          .select('id, phone, full_name, credit_tier, risk_coefficient')
          .eq('id', sessionResponse.data.user.id)
          .single();
        if (customerError && customerError.code !== 'PGRST116') {
          setAuthError(customerError.message);
        } else if (customerResponse) {
          setCustomer(customerResponse as CustomersRow);
        }
      }

      const cachedRate = exchangeRateCache.getRate('usdToSyp');
      if (cachedRate) {
        setExchangeRate(cachedRate);
      } else {
        exchangeRateCache.setRate('usdToSyp', HARD_CODED_RATE);
        setExchangeRate(HARD_CODED_RATE);
      }

      setLoading(false);
    }

    loadData();
  }, [params.productId]);

  useEffect(() => {
    resultVisible.value = withTiming(selectedProduct ? 1 : 0, { duration: 350 });
  }, [selectedProduct, months, downPercent, customer]);

  const animatedResultStyle = useAnimatedStyle(() => ({
    opacity: resultVisible.value,
    transform: [
      {
        translateY: withTiming(resultVisible.value === 1 ? 0 : 18, { duration: 350 }),
      },
    ],
  }));

  const finalPriceUsd = selectedProduct
    ? Number(((selectedProduct.price_usd * 1.2) * (customer?.risk_coefficient ?? 1.05)).toFixed(2))
    : 0;
  const downPaymentUsd = selectedProduct
    ? Number((selectedProduct.price_usd * (downPercent / 100)).toFixed(2))
    : 0;
  const monthlyUsd = selectedProduct
    ? Number(((finalPriceUsd - downPaymentUsd) / months).toFixed(2))
    : 0;
  const monthlySyp = Number((monthlyUsd * exchangeRate).toFixed(0));

  function handleRequest() {
    if (!selectedProduct) {
      return Alert.alert('خطأ', 'يرجى اختيار منتج أولاً.');
    }
    router.push(
      `/request?productId=${encodeURIComponent(selectedProduct.id)}&months=${months}&downPaymentUsd=${downPaymentUsd}&finalPriceUsd=${finalPriceUsd}`,
    );
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#b8860b" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>حاسبة المرابحة</Text>
      {authError ? <Text style={styles.errorText}>{authError}</Text> : null}
      <Text style={styles.sectionTitle}>اختر منتجاً</Text>
      <FlatList
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isActive = item.id === selectedProduct?.id;
          return (
            <TouchableOpacity
              style={[styles.productChip, isActive && styles.productChipActive]}
              onPress={() => setSelectedProductId(item.id)}
            >
              <Text style={[styles.productChipText, isActive && styles.productChipTextActive]}>{item.name}</Text>
              <Text style={styles.productChipPrice}>${item.price_usd.toFixed(2)}</Text>
            </TouchableOpacity>
          );
        }}
      />
      <View style={styles.sliderBlock}>
        <Text style={styles.sliderLabel}>مدة القسط: {months} شهر</Text>
        <Slider
          minimumValue={3}
          maximumValue={18}
          step={1}
          value={months}
          minimumTrackTintColor="#b8860b"
          maximumTrackTintColor="#ddd"
          thumbTintColor="#b8860b"
          onValueChange={(value) => setMonths(Math.round(value))}
        />
      </View>
      <View style={styles.sliderBlock}>
        <Text style={styles.sliderLabel}>الدفعة الأولى: {downPercent}%</Text>
        <Slider
          minimumValue={20}
          maximumValue={50}
          step={5}
          value={downPercent}
          minimumTrackTintColor="#b8860b"
          maximumTrackTintColor="#ddd"
          thumbTintColor="#b8860b"
          onValueChange={(value) => setDownPercent(Math.round(value))}
        />
      </View>
      <View style={styles.summaryRow}>
        <View>
          <Text style={styles.summaryLabel}>السعر النهائي</Text>
          <Text style={styles.summaryValue}>${finalPriceUsd.toFixed(2)}</Text>
        </View>
        <View>
          <Text style={styles.summaryLabel}>الدفعة</Text>
          <Text style={styles.summaryValue}>${downPaymentUsd.toFixed(2)}</Text>
        </View>
      </View>
      <View style={[styles.resultCard, styles.goldCard]}>
        <Text style={styles.resultTitle}>قسطك الشهري</Text>
        <Text style={styles.resultAmount}>${monthlyUsd.toFixed(2)}</Text>
        <Text style={styles.pendingText}>{monthlySyp.toLocaleString()} ل.س</Text>
      </View>
      <View style={[styles.resultCard, styles.animatedBox]}>
        <View style={styles.animateWrapper}>
          <Text style={styles.resultMessage}>المعدل المعتمد: {customer?.risk_coefficient ?? 1.05.toFixed(2)}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.requestButton} onPress={handleRequest} disabled={!selectedProduct}>
        <Text style={styles.requestButtonText}>قدم طلب التقسيط</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  pageTitle: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  productChip: {
    backgroundColor: '#f4f1ec',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 12,
    minWidth: 140,
  },
  productChipActive: { backgroundColor: '#b8860b' },
  productChipText: { fontWeight: '700', marginBottom: 4, color: '#333' },
  productChipTextActive: { color: '#fff' },
  productChipPrice: { color: '#555' },
  sliderBlock: { marginTop: 18 },
  sliderLabel: { marginBottom: 8, fontSize: 15, fontWeight: '600', color: '#333' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 22 },
  summaryLabel: { color: '#555' },
  summaryValue: { fontSize: 18, fontWeight: '700', color: '#111' },
  resultCard: {
    marginTop: 22,
    borderRadius: 18,
    padding: 18,
    backgroundColor: '#fff7d6',
    borderWidth: 1,
    borderColor: '#f0db9b',
  },
  goldCard: { backgroundColor: '#fff4d9' },
  resultTitle: { fontSize: 16, color: '#7a5d1a', fontWeight: '700' },
  resultAmount: { fontSize: 34, fontWeight: '800', color: '#b8860b', marginVertical: 8 },
  pendingText: { fontSize: 18, color: '#555' },
  animatedBox: { marginVertical: 16, backgroundColor: '#eef7ff', borderColor: '#b5d6f0' },
  animateWrapper: { opacity: 1 },
  resultMessage: { fontSize: 14, color: '#32506a' },
  requestButton: {
    marginTop: 10,
    backgroundColor: '#b8860b',
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  requestButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  errorText: { color: '#a00', marginBottom: 16 },
});
