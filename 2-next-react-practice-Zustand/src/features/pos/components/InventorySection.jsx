import React from "react";
import ProductList from "./ProductList";
import CategoryList from "./CategoryList";
import { Search } from "lucide-react";
import ProductAddBtn from "./ProductAddBtn";
import InventoryHeader from "./InventoryHeader";

const InventorySection = () => {
  return (
    <section className="h-full col-span-5 border-r border-gray-200 dark:border-gray-700 bg-gray-50 flex flex-col relative">
      <InventoryHeader />
      <div className="grid grid-cols-6 gap-5">
        <div className="col-span-1">
          <CategoryList />
        </div>
        <div className="col-span-5 h-screen overflow-scroll ">
          <ProductList />
          <ProductAddBtn />
        </div>
      </div>
    </section>
  );
};

export default InventorySection;
