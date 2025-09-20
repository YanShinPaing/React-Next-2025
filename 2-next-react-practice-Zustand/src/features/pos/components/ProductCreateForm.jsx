"use client";
import useCategoryStore from "@/stores/useCategoryStore";
import useProductStore from "@/stores/useProductStore";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ProductCreateForm = () => {
  const { categories } = useCategoryStore();
  const { products, setProductDrawerStatus, addProduct } = useProductStore();
  const handleClose = () => {
    setProductDrawerStatus(false);
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    const newProductId = products[products.length - 1].id + 1;
    const newProduct = {
      id: newProductId,
      name: data.new_product_name,
      price: data.product_price,
      category: data.category,
      image: `/images/${newProductId}.png`,
    };
    addProduct(newProduct);
    reset();
    setProductDrawerStatus(false);
    toast.success("Product added successfully");
  };
  return (
    <div className="p-5">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-10">
          {/* product name */}
          <div className="mb-2">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Name
            </label>
            <input
              {...register("new_product_name", {
                required: { value: true, message: "Product Name is Required" },
              })}
              type="text"
              id="name"
              className={` p-2 block w-full rounded-lg focus-visible:outline-0 ${
                errors.new_product_name
                  ? "border border-red-600"
                  : "border border-gray-500"
              }`}
              placeholder="Type product name"
            />
            {errors.new_product_name && (
              <p className="text-xs text-red-600 mt-1">
                {errors.new_product_name.message}
              </p>
            )}
          </div>
          {/* product price */}
          <div className="mb-2">
            <label
              htmlFor="price"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Price
            </label>
            <input
              {...register("product_price", {
                required: { value: true, message: "Product Price is Required" },
              })}
              type="number"
              id="price"
              className={` p-2 block w-full rounded-lg focus-visible:outline-0 ${
                errors.product_price
                  ? "border border-red-600"
                  : "border border-gray-500"
              }`}
              placeholder="Type product Price"
            />
            {errors.product_price && (
              <p className="text-xs text-red-600 mt-1">
                {errors.product_price.message}
              </p>
            )}
          </div>
          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Category
            </label>
            <select
              id="category"
              {...register("category", {
                required: { value: true, message: "Select Category" },
              })}
              className={`p-2 block w-full rounded-lg focus-visible:outline-0 ${
                errors.category
                  ? "border border-red-500"
                  : "border border-gray-500"
              }`}
              defaultValue=""
            >
              <option value="" disabled>
                Select Category
              </option>
              {categories.map((el) => (
                <option key={el.id} value={el.title}>
                  {el.title}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-red-600 mt-1">
                {errors.category.message}
              </p>
            )}
          </div>
        </div>
        <div className=" flex gap-3">
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2.5 text-sm font-medium text-center text-gray-900 bg-white border border-gray-200 rounded-lg focus:outline-none hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductCreateForm;
