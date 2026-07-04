"use client";
import React from "react";
import { products } from "../../data/products";
import ProductCard from "@/ui/components/ProductCard";

export default function page() {
  return (
    <div className="p-8">
      <h1>Productos</h1>
      <p>Lista de productos disponibles</p>

      <div className="flex flex-wrap justify-center gap-8 mt-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            descripction={product.description}
          />
        ))}
      </div>
    </div>
  );
}
