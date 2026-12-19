import { useCallback, useState, memo } from "react";
import apiClient from "../../../../core/api/apiClient";
import { ProductResponseDTO, ProductDTO } from "../models/ProductDTO";

export class ProductRemoteDataSource {

  async getProducts(): Promise<ProductDTO[]> {
    const response = await apiClient.get<ProductResponseDTO>(
      "/products?limit=20"
    );

    return response.data.products;
  }

  async getProductById(id: number): Promise<ProductDTO> {
    const response = await apiClient.get<ProductDTO>(
      `/products/${id}`
    );

    return response.data;
  }
}