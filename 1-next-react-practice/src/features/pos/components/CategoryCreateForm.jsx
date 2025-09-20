import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const CategoryCreateForm = ({ storeCategory, setOpenDrawer }) => {
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const formData = new FormData(e.target);
  //   // console.log(formData.get("new_category_name"));
  //   storeCategory(formData.get("new_category_name"));
  //   e.target.reset();
  //   setOpenDrawer(false);
  // };

  const handleCancel = () => {
    setOpenDrawer(false);
  };

  // React Hook Form

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const onSubmit = (data) => {
    storeCategory(data.new_category_name);
    reset();
    toast.success("Category is added");
    setOpenDrawer(false);
  };
  return (
    <div className="p-5">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-5">
          <label className="text-md" htmlFor="categoryName">
            New Category Name
          </label>
          <input
            {...register("new_category_name", {
              required: { value: true, message: "Category name is required" },
              minLength: { value: 4, message: "Min length is 4" },
            })}
            type="text"
            className={` p-2 block w-full rounded-lg focus-visible:outline-0 ${
              errors.new_category_name
                ? "border border-red-600"
                : "border border-gray-500"
            }`}
          />
          {errors.new_category_name && (
            <p className="text-red-600 text-sm">
              {errors.new_category_name.message}
            </p>
          )}
        </div>
        <div className="flex items-start mb-4">
          <div className="flex items-center h-5">
            <input
              id="remember"
              type="checkbox"
              defaultValue
              className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
              required
            />
          </div>
          <label
            htmlFor="remember"
            className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            I'm sure to create new category
          </label>
        </div>

        <div className=" flex gap-3">
          <button
            type="button"
            onClick={handleCancel}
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

export default CategoryCreateForm;
