import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { Product } from "../../domain/entities/Product";
import { ProductRemoteDataSource } from "../datasources/ProductRemoteDataSource";

export class ProductRepositoryImpl implements ProductRepository {

  constructor(
    private remoteDataSource: ProductRemoteDataSource
  ) {}

  async getProducts(): Promise<Product[]> {
    const response = await this.remoteDataSource.getProducts();

    return response.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price,
      discountPercentage: item.discountPercentage,
      rating: item.rating,
      stock: item.stock,
      thumbnail: item.thumbnail,
      category: item.category,
    }));
  }

  async getProductById(id: number): Promise<Product> {
    const item = await this.remoteDataSource.getProductById(id);

    return {
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price,
      discountPercentage: item.discountPercentage,
      rating: item.rating,
      stock: item.stock,
      thumbnail: item.thumbnail,
      category: item.category,
    };
  }
}