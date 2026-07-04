import Image from "next/image";

type ProductCardProps = {
  title: string;
  price: number;
  image: string;
  descripction: string;
};

export default function ProductCard({
  title,
  price,
  image,
  descripction,
}: ProductCardProps) {
  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden w-72 hover:shadow-lg transition">
      <Image
        width={50}
        height={50}
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold mt-4">{title}</h2>
        <p className="text-gray-600 mt-2">{descripction}</p>
        <p className="text-gray-800 font-bold mt-4">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}
