import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function CalculatorScreen() {
  const [amount, setAmount] = useState('100000');
  const [margin, setMargin] = useState('10');

  const result = useMemo(() => {
    const principal = Number(amount) || 0;
    const rate = Number(margin) || 0;
    const total = principal + (principal * rate) / 100;
    return total.toFixed(2);
  }, [amount, margin]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>حاسبة المرابحة</Text>
      <TextInput style={styles.input} value={amount} keyboardType="numeric" onChangeText={setAmount} placeholder="المبلغ" />
      <TextInput style={styles.input} value={margin} keyboardType="numeric" onChangeText={setMargin} placeholder="النسبة" />
      <Text style={styles.result}>الإجمالي: {result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  result: { fontSize: 20, marginTop: 12, fontWeight: '700', color: '#b8860b' },
});
