import { apiFetch } from "@/services/api";
import {
  PostProductRequest,
  PostProductResponse,
  DeleteProductResponse,
  UpdateProductRequest,
  UpdateProductResponse,
} from "../interfaces/product.interface";

// GET para obtener el listado completo
export async function getProducts() {
  return apiFetch("/products");
}

// POST para crear productos
export function postProduct(
  data: PostProductRequest,
): Promise<PostProductResponse> {
  return apiFetch("/products", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
// DELETE para eliminar un producto
export function deleteProduct(id: number): Promise<DeleteProductResponse> {
  return apiFetch(`/products/${id}`, {
    method: "DELETE",
  });
}
// UPDATE para modificar producto
export function updateProduct(
  id: number,
  data: UpdateProductRequest,
): Promise<UpdateProductResponse> {
  return apiFetch(`/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function getProductById(id: number): Promise<UpdateProductResponse> {
  return apiFetch(`/products/${id}`);
}
