export interface ProductDTO {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    thumbnail: string;
    category: string;
  }
  
  export interface ProductResponseDTO {
    products: ProductDTO[];
    total: number;
    skip: number;
    limit: number;
  }