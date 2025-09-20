"use client";

import React from "react";
import ProductCreateForm from "./ProductCreateForm";
import { X } from "lucide-react";
import useProductStore from "@/stores/useProductStore";

const ProductCreateDrawer = () => {
  const { productDrawerStatus, setProductDrawerStatus } = useProductStore();
  const handleClose = () => {
    setProductDrawerStatus(false);
  };
  return (
    <div
      className={`fixed w-[350px] top-0 left-0 z-40 bg-white shadow-sm h-screen duration-300 ${
        productDrawerStatus ? "translate-0" : "-translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center p-5">
        <h3 className=" font-bold text-xl ">Create new Product</h3>
        <X onClick={handleClose} className="active:scale-90 duration-150" />
      </div>
      <ProductCreateForm />
    </div>
  );
};

export default ProductCreateDrawer;
