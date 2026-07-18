"use client";
import { useEffect } from "react";
import Button from "../ui/components/Button";
import ProductCard from "./productos/components/ProductCard";

export default function Home() {
  useEffect(() => {
    // This code will run on the client side after the component mounts
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => console.log(data));
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Eyebrow */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-xs font-semibold tracking-wide uppercase">
            Desarrollando un sistema con Next.js
          </span>
        </div>

        {/* Hero */}
        <div className="mt-8 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Bienvenido a la clase con{" "}
            <span className="bg-linear-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Next.js
            </span>
          </h1>
          <p className="mt-5 text-lg text-slate-500 leading-relaxed">
            Este es un ejemplo simple de una página construida con Next.js,
            pensado para explorar componentes, estilos y buenas prácticas.
          </p>

          <div className="mt-8 flex justify-center">
            <Button onClick={() => alert("¡Botón clickeado!")}>
              Haz clic aquí
            </Button>
          </div>
        </div>

        {/* Products */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold text-slate-900 text-center">
            Productos destacados
          </h2>
          <p className="mt-2 text-slate-500 text-center">
            Un vistazo a cómo luce nuestro componente ProductCard.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard
              title="Producto de ejemplo"
              price={19.99}
              image="https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp"
              description="Este es un producto de ejemplo para mostrar cómo se ve un ProductCard."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
