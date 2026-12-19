
import { useState, useCallback, useMemo } from "react";

import { Product } from "../../domain/entities/Product";
import { GetProductsUseCase } from "../../domain/usecases/GetProductsUseCase";

export const useProductViewModel = (
  getProductsUseCase: GetProductsUseCase
) => {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getProductsUseCase.execute();

      setProducts(result);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to fetch products"
      );
    } finally {
      setLoading(false);
    }
  }, [getProductsUseCase]);

  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  return {
    products,
    loading,
    error,
    search,
    setSearch,
    fetchProducts,
    filteredProducts,
  };
};
