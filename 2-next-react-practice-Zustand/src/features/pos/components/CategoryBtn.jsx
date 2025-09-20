import useCategoryStore from "@/stores/useCategoryStore";
import React from "react";

const CategoryBtn = ({ category: { id, title } }) => {
  const { activeCategory, selectCategory } = useCategoryStore();

  const handleClick = () => {
    selectCategory(title);
  };

  return (
    <button
      onClick={handleClick}
      className={` text-sm text-end px-4 py-2 ${
        title === activeCategory
          ? "border border-blue-600 bg-blue-200 rounded-lg"
          : ""
      }`}
    >
      {title}
    </button>
  );
};

export default CategoryBtn;
