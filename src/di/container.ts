import { ProductRemoteDataSource } from "../features/products/data/datasources/ProductRemoteDataSource";

import { ProductRepositoryImpl } from "../features/products/data/repositories/ProductRepositoryImpl";

import { GetProductsUseCase } from "../features/products/domain/useCases/GetProductsUseCase"

const productRemoteDataSource = new ProductRemoteDataSource();

const productRepository = new ProductRepositoryImpl(
  productRemoteDataSource
);

export const getProductsUseCase = new GetProductsUseCase(
  productRepository
);