import Image from "next/image";
import ProductModal from "./ProductModal";

type ProductCardProps = {
  title: string;
  price: number;
  image: string;
  description: string;
  rating?: number; // Optional property for rating
  category?: string; // Propiedad opcional para la categoría
};

export default function ProductCard({
  title,
  price,
  image,
  description,
  rating,
  category,
}: ProductCardProps) {
  return (
    <div className="flex h-full w-72 flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Image
        width={50}
        height={50}
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-4">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold leading-snug text-slate-900">
            {title}
          </h2>
          {rating !== undefined && (
            <div className="flex items-center gap-1 text-sm">
              <span className="text-yellow-500">★</span>
              <span className="text-slate-600">{rating.toFixed(1)}</span>
            </div>
          )}
          {category && (
            <span className="inline-flex w-fit rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
              {category}
            </span>
          )}
          <p className="text-sm leading-6 text-slate-600">
            {description.slice(0, 80)}...
          </p>
        </div>

        <div className="mt-auto pt-6">
          <p className="text-lg font-bold text-slate-900">
            ${price.toFixed(2)}
          </p>
          <div className="mt-4">
            <ProductModal title={title} description={description} />
          </div>
        </div>
      </div>
    </div>
  );
}
