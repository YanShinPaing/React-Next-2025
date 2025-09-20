import useCategoryStore from "@/stores/useCategoryStore";
import React from "react";

const CategoryBtn = ({ category: { id, title } }) => {
  const { activeCategoryId, selectCategory } = useCategoryStore();

  const handleClick = () => {
    selectCategory(id);
  };

  return (
    <button
      onClick={handleClick}
      className={` text-sm text-end px-4 py-2 ${
        id === activeCategoryId
          ? "border border-blue-600 bg-blue-200 rounded-lg"
          : ""
      }`}
    >
      {title}
    </button>
  );
};

export default CategoryBtn;
