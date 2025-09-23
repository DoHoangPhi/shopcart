import { cn } from "@/lib/utils";
import { Product } from "@/sanity.types";
import { Heart } from "lucide-react";
import React from "react";

const AddToWishlistProduct = ({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) => {
  return (
    <div className={cn("absolute top-2 right-2 z-10",className)}>
      <button className="p-2.5 rounded-full hover:bg-shop_light_green
      hover:text-white hoverEffect bg-shop_light-bg">
        <Heart size={15} />
      </button>
    </div>
  );
};

export default AddToWishlistProduct;
