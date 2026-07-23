import { useState } from "react";
import DialogComponent from "@/ui/components/Dialog";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

type Props = {
  product: Product;
  trigger: React.ReactNode;
};

export default function ProductDetailModal({ product, trigger }: Props) {
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <DialogComponent
      open={open}
      onOpenChange={(isOpen: boolean) => {
        setOpen(isOpen);
        if (!isOpen) handleClose();
      }}
      trigger={trigger}
      title={product.title}
      description={product.description}
      image={product.image}
      size="md"
      footer={
        <div className="flex justify-between items-center w-full">
          {" "}
          <p className="text-sm text-muted-foreground">
            Precio: ${product.price}
          </p>
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition text-sm"
          >
            Cerrar
          </button>
        </div>
      }
    >
      <></>
    </DialogComponent>
  );
}
