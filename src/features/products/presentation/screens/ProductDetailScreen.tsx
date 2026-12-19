import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Product } from '../../domain/entities/Product';
import React from 'react';

import {
    View,
    Text,
    Image,
    StyleSheet,
    Button,
} from 'react-native';

// Define the navigation parameter types
export type RootStackParamList = {
  ProductList: undefined;
  ProductDetail: {
    product: Product;
  };
};

// Define screen props
type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export default function ProductDetailScreen({ route, navigation }: Props) {
  const { product } = route.params;

    return (
        <View style= { styles.container } >

        <Image
        source={ { uri: product.thumbnail } }
    style = { styles.image }
        />

        <Text style={ styles.title }>
            { product.title }
            </Text>

            < Text style = { styles.price } >
                ${ product.price }
    </Text>

        <Text>
    { product.description }
    </Text>

        <Text>
    Rating: { product.rating }
    </Text>

        <Text>
        Available stock: { product.stock }
    </Text>

        < Button
    title = "Back to Products"
    onPress = {() => navigation.goBack()
}
      />

    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    image: {
        width: '100%',
        height: 250,
        resizeMode: 'contain',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginVertical: 10,
    },
    price: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 10,
    },
});