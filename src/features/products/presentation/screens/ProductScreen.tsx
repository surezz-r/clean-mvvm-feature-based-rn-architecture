
import React, { useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  Button,
  Alert,
} from "react-native";

import ProductCard from "../components/ProductCard";

import { getProductsUseCase } from "../../../../di/container";

import { useProductViewModel } from "../viewmodels/ProductViewModel";

export default function ProductScreen({ navigation }: any) {

  const vm = useProductViewModel(getProductsUseCase);

  useEffect(() => {
    vm.fetchProducts();
  }, [vm.fetchProducts]);

  if (vm.loading && vm.products.length === 0) {
    return (
      <ActivityIndicator size="large" />
    );
  }

  if (vm.error && vm.products.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        <Text>{vm.error}</Text>

        <Button
          title="Retry"
          onPress={vm.fetchProducts}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>

      <TextInput
        placeholder="Search products..."
        value={vm.search}
        onChangeText={vm.setSearch}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 8,
        }}
      />

      <FlatList
        data={vm.filteredProducts}
        numColumns={2}
        keyExtractor={item => item.id.toString()}
        refreshing={vm.loading}
        onRefresh={vm.fetchProducts}
        ListEmptyComponent={
          <Text>No products found</Text>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={product =>
              navigation.navigate('ProductDetail', {
                product: item,
              })
            }
            onAddToCart={product =>
              console.log("Add to cart:", product.id)
            }
          />
        )}
      />
    </View>
  );
}
