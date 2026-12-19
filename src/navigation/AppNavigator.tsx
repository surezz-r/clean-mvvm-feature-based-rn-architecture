
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProductScreen from '../features/products/presentation/screens/ProductScreen';
import ProductDetailScreen from '../features/products/presentation/screens/ProductDetailScreen';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Products"
        component={ProductScreen}
        options={{ title: 'Products' }}
      />

      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Product Details' }}
      />
    </Stack.Navigator>
  );
}
