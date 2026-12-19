import type { Product } from '../features/products/domain/entities/Product';

export type RootStackParamList = {
  Products: undefined;
  ProductDetail: {
    product: Product;
  };
};