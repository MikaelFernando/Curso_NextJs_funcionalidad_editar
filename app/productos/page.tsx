"use client";

import { useState } from "react";
import ProductCard from "@/app/productos/components/ProductCard";
import { useGetProduct } from "./hooks/useGetProduct";

export default function Productos() {
  const { products, loading, error } = useGetProduct();
  const [selectedCategory, setSelectedCategory] = useState("all");

  if (loading) {
    return <div className="p-10">Cargando productos...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-500">{error}</div>;
  }

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-2xl font-bold mb-4">Productos desde la API</h1>
      <div className="flex gap-4 mb-6 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm border transition 
            ${
              selectedCategory === category
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            description={product.description}
            image={product.image}
            rating={product.rating?.rate}
            category={product.category}
          />
        ))}
      </div>
    </div>
  );
}
