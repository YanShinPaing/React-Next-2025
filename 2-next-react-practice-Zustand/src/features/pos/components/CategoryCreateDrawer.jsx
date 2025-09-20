import { X } from "lucide-react";
import React from "react";
import CategoryCreateForm from "./CategoryCreateForm";

const CategoryCreateDrawer = ({ openDrawer, setOpenDrawer, storeCategory }) => {
  const handleClose = () => {
    setOpenDrawer(false);
  };
  return (
    <div
      className={`fixed w-[350px] top-0 left-0 z-40 bg-white shadow-sm h-screen duration-300 ${
        openDrawer ? "translate-0" : "-translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center p-5">
        <h3 className=" font-bold text-xl ">Create new category</h3>
        <X onClick={handleClose} />
      </div>
      <CategoryCreateForm
        storeCategory={storeCategory}
        setOpenDrawer={setOpenDrawer}
      />
    </div>
  );
};

export default CategoryCreateDrawer;
