"use client";

import React from "react";
import ProductCard from "./ProductCard";
import useProductStore from "@/stores/useProductStore";

const ProductList = () => {
  const { products } = useProductStore();
  return (
    <div className="grid grid-cols-3 gap-3">
      {products.map((el) => (
        <ProductCard key={el.id} product={el} />
      ))}
    </div>
  );
};

export default ProductList;
