import { Product } from "../interfaces/getproduct.interface";
export async function getProducts(): Promise<Product[]> {
  const response = await fetch("https://fakestoreapi.com/products");
  if (!response.ok) {
    throw new Error("Error al obtener los productos");
  }
  const products: Product[] = await response.json();
  return products;
}
