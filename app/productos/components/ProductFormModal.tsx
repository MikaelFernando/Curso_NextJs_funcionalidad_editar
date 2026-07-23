import DialogComponent from "@/ui/components/Dialog";
import { useState, useEffect } from "react";
import usePostProduct from "../hooks/usePostProduct";
import { PostProductRequest } from "../interfaces/product.interface";
import { safeParse } from "valibot";
import { productSchema } from "../validations/product.schema";

import useUpdateProduct from "../hooks/useUpdateProduct";
import { Product } from "../interfaces/getproduct.interface";

type Props = {
  trigger: React.ReactNode;
  // product?: PostProductRequest;
  product?: Product;
  onSuccess?: () => void;
};
export default function ProductFormModal({
  trigger,
  product,
  onSuccess,
}: Props) {
  // const { createProduct, loading, error } = usePostProduct();
  const {
    createProduct,
    loading: createLoading,
    error: createError,
  } = usePostProduct();
  const {
    updateProductById,
    loading: updateLoading,
    error: updateError,
  } = useUpdateProduct();

  const [title, setTitle] = useState(product?.title || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price || 0);
  const [category, setCategory] = useState(product?.category || "");
  const [image, setImage] = useState(product?.image || "");
  const [rate, setRate] = useState(product?.rating?.rate || 0);
  const [count, setCount] = useState(product?.rating?.count || 0);
  const [open, setOpen] = useState(false);

  const loading = createLoading || updateLoading;
  const error = createError || updateError;
  const isEditing = !!product;
  // para cargar los datos
  useEffect(() => {
    if (product && open) {
      setTitle(product.title || "");
      setDescription(product.description || "");
      setPrice(
        typeof product.price === "string"
          ? parseFloat(product.price)
          : product.price,
      );
      setCategory(product.category || "");
      setImage(product.image || "");
      setRate(product.rating?.rate || 0);
      setCount(product.rating?.count || 0);
    }
  }, [product, open]);

  const handleClose = () => {
    setOpen(false);
    if (!isEditing) {
      setTitle("");
      setDescription("");
      setPrice(0);
      setCategory("");
      setImage("");
      setRate(0);
      setCount(0);
    }
  };

  const handleSubmit = async () => {
    const payload: PostProductRequest = {
      title,
      description,
      price: Number(price),
      category,
      image,
      rating: {
        rate,
        count,
      },
    };

    try {
      if (isEditing && product?.id) {
        // editar
        await updateProductById(product.id, payload);
        console.log(`Producto ${product.id} actualizado`);
      } else {
        // crear
        await createProduct(payload);
        console.log("Producto creado");
      }

      setOpen(false);
      if (onSuccess) onSuccess();
    } catch {
      // El error ya está en el estado
    }
  };

  return (
    <DialogComponent
      open={open}
      onOpenChange={(isOpen: boolean) => {
        setOpen(isOpen);
        if (!isOpen) handleClose();
      }}
      trigger={trigger}
      title={product ? "Editar Producto" : "Agregar Producto"}
      description="Completa la información del producto"
      size="lg"
      footer={
        <div className="flex gap-3">
          <button
            onClick={handleClose}
            className="text-black px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className=" px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
        </div>
      }
    >
      <div className="m-2 space-y-5 ">
        {error && (
          <p className="col-span-1 md:col-span-2 text-sm text-red-600">
            {error}
          </p>
        )}
        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Título
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Descripción
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-32 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Precio
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Categoría
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Imagen
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Calificación
          </label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold tracking-wide text-slate-800">
            Número de reseñas
          </label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-4<PASSWORD> focus:border-slate<KEY> focus:ring<KEY>"
          />
        </div>
      </div>
    </DialogComponent>
  );
}
