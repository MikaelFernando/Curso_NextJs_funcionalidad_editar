"use client";

import DialogComponent from "@/ui/components/Dialog";

type Props = {
  trigger: React.ReactNode;
  productId: number;
  onDelete: (id: number) => void;
};

export default function DeleteProductModal({
  trigger,
  productId,
  onDelete,
}: Props) {
  return (
    <DialogComponent
      trigger={trigger}
      title="Eliminar Producto"
      description="¿Estás seguro de que quieres eliminar este producto?"
      size="sm"
      footer={
        <>
          <button className="px-4 py-2 border rounded">Cancelar</button>
          <button
            className="px-4 py-2 bg-red-500 text-white rounded"
            onClick={() => onDelete(productId)}
          >
            Eliminar
          </button>
        </>
      }
    >
      <p>Esta acción no se puede deshacer.</p>
    </DialogComponent>
  );
}
