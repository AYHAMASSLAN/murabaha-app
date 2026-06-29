import React from 'react';
import { View, Text } from 'react-native';

export default function Header({ title = '' }: { title?: string }) {
  return (
    <View style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee' }}>
      <Text style={{ fontSize: 18 }}>{title}</Text>
    </View>
  );
}
