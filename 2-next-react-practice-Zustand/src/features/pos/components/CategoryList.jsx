"use client";
import React, { useState } from "react";
import CategoryBtn from "./CategoryBtn";
import CategoryCreateBtn from "./CategoryCreateBtn";
import useCategoryStore from "@/stores/useCategoryStore";

const CategoryList = () => {
  const { categories } = useCategoryStore();
  return (
    <>
      <div className="flex flex-col gap-5">
        {categories.map((el) => (
          <CategoryBtn key={el.id} category={el} />
        ))}
        <CategoryCreateBtn />
      </div>
    </>
  );
};

export default CategoryList;
