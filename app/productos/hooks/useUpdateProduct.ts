import { useState } from "react";
import { updateProduct } from "../service/product.service";
import {
  UpdateProductRequest,
  UpdateProductResponse,
} from "../interfaces/product.interface";

export default function useUpdateProduct() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateProductById = async (
    id: number,
    data: UpdateProductRequest,
  ): Promise<UpdateProductResponse> => {
    setLoading(true);
    setError(null);

    try {
      const updatedProduct = await updateProduct(id, data);
      return updatedProduct;
    } catch (error) {
      setError("Error al actualizar producto");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    updateProductById,
    loading,
    error,
  };
}
