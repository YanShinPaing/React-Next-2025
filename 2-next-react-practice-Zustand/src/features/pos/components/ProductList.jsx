"use client";

import React from "react";
import ProductCard from "./ProductCard";
import useProductStore from "@/stores/useProductStore";
import useCategoryStore from "@/stores/useCategoryStore";

const ProductList = () => {
  const { q, filteredProducts } = useProductStore();
  const { activeCategory } = useCategoryStore();
  return (
    <div className="grid grid-cols-3 gap-3">
      {filteredProducts(activeCategory, q).length === 0 && (
        <div className="col-span-full text-center">
          <h1 className="text-3xl font-bold text-red-600">
            There is no products !
          </h1>
        </div>
      )}
      {filteredProducts(activeCategory, q).map((el) => (
        <ProductCard key={el.id} product={el} />
      ))}
    </div>
  );
};

export default ProductList;
