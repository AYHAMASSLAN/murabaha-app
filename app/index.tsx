import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useAuth } from '../src/contexts/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { supabase } from '../src/lib/supabase';
import type { ProductsRow } from '../src/types/database';

const COLUMN_COUNT = 2;
const SCREEN_PADDING = 16;

export default function Catalog() {
  const [products, setProducts] = useState<ProductsRow[]>([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();
  const { user, signOut } = useAuth();

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('products')
        .select('id, name, price_usd, image_url, description')
        .order('name', { ascending: true });
      if (fetchError) {
        setError(fetchError.message);
      } else if (data) {
        setProducts(data as ProductsRow[]);
      }
      setLoading(false);
    }
    loadProducts();
  }, []);

  const displayedProducts = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(searchText.trim().toLowerCase()),
      ),
    [products, searchText],
  );

  const renderProduct = useCallback(({ item }: { item: ProductsRow }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push(`/calculator?productId=${encodeURIComponent(item.id)}`)}
      >
        {item.image_url ? (
          <Image source={{ uri: item.image_url }} style={styles.productImage} resizeMode="cover" />
        ) : (
          <View style={styles.placeholderImage}>
            <MaterialCommunityIcons name="cube-outline" size={32} color="#888" />
          </View>
        )}
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>${item.price_usd.toFixed(2)}</Text>
      </TouchableOpacity>
    );
  }, [router]);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const { data, error: fetchError } = await supabase
        .from('products')
        .select('id, name, price_usd, image_url, description')
        .order('name', { ascending: true });
      if (fetchError) {
        // ignore here; use existing error state
      } else if (data) {
        setProducts(data as ProductsRow[]);
      }
    } catch (e) {
      // ignore
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Murabaha Catalog</Text>
        {user ? (
          <TouchableOpacity onPress={signOut} style={styles.loginLink}>
            <Text style={styles.loginText}>تسجيل خروج</Text>
          </TouchableOpacity>
        ) : (
          <Link href="/login" style={styles.loginLink}>
            <Text style={styles.loginText}>تسجيل دخول</Text>
          </Link>
        )}
      </View>
      <Text style={styles.subtitle}>ابحث عن المنتج الذي تريد شرائه بالتقسيط.</Text>
      <TextInput
        placeholder="ابحث عن منتج"
        value={searchText}
        onChangeText={setSearchText}
        style={styles.searchInput}
      />
      {loading ? (
        <ActivityIndicator style={{ marginTop: 24 }} size="large" color="#b8860b" />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={displayedProducts}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          numColumns={COLUMN_COUNT}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          initialNumToRender={4}
          maxToRenderPerBatch={6}
          windowSize={10}
          ListEmptyComponent={<Text style={styles.emptyText}>لا يوجد منتجات مطابقة.</Text>}
        />
      )}
    </View>
  );
}

const windowWidth = Dimensions.get('window').width;
const cardWidth = (windowWidth - SCREEN_PADDING * 2 - 12) / 2;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: SCREEN_PADDING },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { color: '#555', marginBottom: 14 },
  loginLink: { padding: 8 },
  loginText: { color: '#b8860b', fontWeight: '600' },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  listContent: { paddingBottom: 24 },
  columnWrapper: { justifyContent: 'space-between', marginBottom: 12 },
  card: {
    width: cardWidth,
    backgroundColor: '#faf5eb',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f2e7d5',
  },
  productImage: { width: '100%', height: 100, borderRadius: 12, marginBottom: 12 },
  placeholderImage: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    backgroundColor: '#f4f1ec',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  productName: { fontWeight: '700', marginBottom: 6 },
  productPrice: { color: '#b8860b', fontSize: 16, fontWeight: '700' },
  errorText: { color: '#a00', marginTop: 24 },
  emptyText: { textAlign: 'center', marginTop: 24, color: '#555' },
});
