"use client";

import useCategoryStore from "@/stores/useCategoryStore";
import useProductStore from "@/stores/useProductStore";
import { Search } from "lucide-react";
import React from "react";
import ProductSearchInput from "./ProductSearchInput";

const InventoryHeader = () => {
  const { activeCategory } = useCategoryStore();
  const { filteredProducts, q } = useProductStore();
  return (
    <div className="flex justify-between items-center p-5">
      <h3 className="text-2xl">
        Product List ({filteredProducts(activeCategory, q).length})
      </h3>
      <ProductSearchInput />
    </div>
  );
};

export default InventoryHeader;
