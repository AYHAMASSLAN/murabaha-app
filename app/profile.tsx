import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { supabase } from '../src/lib/supabase';
import type { CustomersRow } from '../src/types/database';

const TIER_COLORS: Record<string, string> = {
  bronze: '#b5692f',
  silver: '#8f8f8f',
  gold: '#b8860b',
  platinum: '#4a90e2',
};
const tierSteps = ['bronze', 'silver', 'gold', 'platinum'] as const;

export default function Profile() {
  const [customer, setCustomer] = useState<CustomersRow | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase.from('customers').select('phone, full_name, credit_tier, risk_coefficient').eq('id', userData.user.id).single();
      if (!error && data) {
        setCustomer(data as CustomersRow);
      }
      setLoading(false);
    }
    loadProfile();
  }, []);

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert('خطأ أثناء تسجيل الخروج', error.message);
    } else {
      Alert.alert('تم تسجيل الخروج');
    }
  }

  const activeIndex = customer ? tierSteps.indexOf(customer.credit_tier) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>الملف الشخصي</Text>
      {loading ? (
        <Text style={styles.loadingText}>جاري تحميل البيانات...</Text>
      ) : customer ? (
        <>
          <View style={styles.profileCard}>
            <Text style={styles.label}>الاسم</Text>
            <Text style={styles.value}>{customer.full_name}</Text>
            <Text style={styles.label}>الهاتف</Text>
            <Text style={styles.value}>{customer.phone}</Text>
            <Text style={styles.label}>المستوى الائتماني</Text>
            <View style={[styles.badge, { backgroundColor: TIER_COLORS[customer.credit_tier] || '#b8860b' }]}>
              <Text style={styles.badgeText}>{customer.credit_tier.toUpperCase()}</Text>
            </View>
            <Text style={styles.label}>معامل المخاطر</Text>
            <Text style={styles.value}>{customer.risk_coefficient.toFixed(2)}</Text>
          </View>
          <View style={styles.warrantyCard}>
            <Text style={styles.sectionTitle}>سلم الضمان</Text>
            {tierSteps.map((tier, index) => {
              const isActive = index <= activeIndex;
              return (
                <View key={tier} style={styles.stepRow}>
                  <View style={[styles.stepBullet, { backgroundColor: isActive ? TIER_COLORS[tier] : '#ddd' }]} />
                  <Text style={[styles.stepLabel, { color: isActive ? '#222' : '#888' }]}>{tier === 'bronze' ? 'برونزي' : tier === 'silver' ? 'فضي' : tier === 'gold' ? 'ذهبي' : 'بلاتيني'}</Text>
                </View>
              );
            })}
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
            <Text style={styles.logoutButtonText}>تسجيل الخروج</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.errorText}>يرجى تسجيل الدخول أولاً لعرض ملفك الشخصي.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 18 },
  loadingText: { color: '#555' },
  profileCard: { backgroundColor: '#f9f4ec', padding: 18, borderRadius: 18, marginBottom: 18 },
  label: { color: '#777', marginTop: 14 },
  value: { fontSize: 16, fontWeight: '600', marginTop: 4 },
  badge: { marginTop: 12, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, alignSelf: 'flex-start' },
  badgeText: { color: '#fff', fontWeight: '700' },
  warrantyCard: { backgroundColor: '#fff8e6', padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#f1e0b6' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  stepBullet: { width: 14, height: 14, borderRadius: 7, marginRight: 10 },
  stepLabel: { fontSize: 15 },
  logoutButton: { marginTop: 22, backgroundColor: '#b8860b', paddingVertical: 14, borderRadius: 16, alignItems: 'center' },
  logoutButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  errorText: { color: '#a00', fontSize: 16 },
});
