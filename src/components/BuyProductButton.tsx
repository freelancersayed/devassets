"use client";

import { useState } from "react";
import type { CatalogProduct } from "@/data/products";
import CheckoutModal from "@/components/CheckoutModal";

interface BuyProductButtonProps {
  product: CatalogProduct;
  label?: string;
  className?: string;
}

export default function BuyProductButton({
  product,
  label = "Buy Now",
  className = "",
}: BuyProductButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={
          className ||
          "px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#34D399] active:scale-[0.98] text-[#09090B] text-xs font-semibold transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
        }
      >
        {label}
      </button>

      {isOpen && (
        <CheckoutModal product={product} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}

