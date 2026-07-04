"use client";
import Button from "../ui/components/Button";
import ProductCard from "../ui/components/ProductCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8">
      <Link href="/about" className="text-blue-600 underline">
        Ir a la página Sobre Nosotros
      </Link>

      <h1>Bienvenidos a su primera clase con Nextjs</h1>
      <p>Este es un simple ejemplo de una página en Next.js</p>

      <Button onClick={() => alert("¡Botón clickeado!")}>Haz clic aquí</Button>

      <ProductCard
        title="Producto de ejemplo"
        price={19.99}
        image="https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp"
        descripction="Este es un producto de ejemplo para mostrar cómo se ve un ProductCard."
      />
    </div>
  );
}
