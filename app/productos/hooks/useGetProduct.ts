import { useState, useEffect } from "react";
import { Product } from "../interfaces/getproduct.interface";
import { getProducts } from "../service/product.service";

export function useGetProduct(refreshKey?: number) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error al cargar productos");
        setLoading(false);
      });
  }, [refreshKey]);
  return {
    products,
    loading,
    error,
  };
}
