"use client";

import ProductCard from "@/ui/components/ProductCard";
import { useGetProduct } from "./hooks/useGetProduct";

export default function Productos() {
  const { products, loading, error } = useGetProduct();

  if (loading) {
    return <div className="p-10">Cargando productos...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <h1 className="text-2xl font-bold mb-4">Productos desde la API</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            description={product.description}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}
