
import React from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { Product } from "../../domain/entities/Product";

interface Props {
  product: Product;
  onPress: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onPress,
  onAddToCart,
}: Props) {

  onAddToCart = () => {
    //Trigger add to cart
  }

  return (
    <View style={styles.card}>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onPress(product)}
      >

        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
        />

        <Text numberOfLines={2} style={styles.title}>
          {product.title}
        </Text>

        <Text style={styles.price}>
          ${product.price}
        </Text>

        <Text>⭐ {product.rating}</Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => onAddToCart(product)}
      >
        <Text style={styles.buttonText}>
          Add to Cart
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
  },

  image: {
    height: 130,
    width: "100%",
    resizeMode: "contain",
  },

  title: {
    fontSize: 14,
    marginVertical: 8,
  },

  price: {
    fontSize: 17,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#1677FF",
    padding: 10,
    marginTop: 10,
    borderRadius: 6,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
  },
});
