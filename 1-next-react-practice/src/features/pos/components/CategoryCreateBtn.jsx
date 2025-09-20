"use client";
import { Plus } from "lucide-react";
import React, { useState } from "react";
import CategoryCreateDrawer from "./CategoryCreateDrawer";

const CategoryCreateBtn = ({ storeCategory }) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const handleClick = () => {
    setOpenDrawer(!openDrawer);
  };
  return (
    <>
      <button
        onClick={handleClick}
        className="flex items-center justify-end text-sm px-4 py-2"
      >
        {" "}
        <Plus className="size-3" /> <span>Create</span>
      </button>
      <CategoryCreateDrawer
        storeCategory={storeCategory}
        openDrawer={openDrawer}
        setOpenDrawer={setOpenDrawer}
      />
    </>
  );
};

export default CategoryCreateBtn;
