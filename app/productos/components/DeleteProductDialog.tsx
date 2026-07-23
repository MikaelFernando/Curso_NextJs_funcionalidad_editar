"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import useDeleteProduct from "../hooks/useDeleteProduct";
import DialogComponent from "@/ui/components/Dialog";

type Props = {
  trigger: React.ReactNode;
  productId: number;
  productTitle?: string;
  onDelete: (id: number) => void;
};

export default function DeleteProductModal({
  trigger,
  productId,
  onDelete,
}: Props) {
  const { removeProduct, loading, error } = useDeleteProduct();

  const handleDelete = async () => {
    try {
      await removeProduct(productId);
      onDelete(productId);
    } catch {
      // El error se maneja desde el hook
    }
  };
  return (
    <DialogComponent
      trigger={trigger}
      title="Eliminar Producto"
      description="¿Estás seguro de que quieres eliminar este producto?"
      size="sm"
      footer={
        <>
          <DialogPrimitive.Close asChild>
            <button className="text-black px-4 py-2 border rounded">
              Cancelar
            </button>
          </DialogPrimitive.Close>
          <button
            className="px-4 py-2 bg-red-500 text-white rounded"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Eliminando..." : "Eliminar"}
          </button>
        </>
      }
    >
      {error && <p className="text-sm text-red-500">{error}</p>}
      <p className="text-black">Esta acción no se puede deshacer.</p>
    </DialogComponent>
  );
}
