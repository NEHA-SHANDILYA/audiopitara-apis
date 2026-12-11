const CategoryBusiness = require("../../business.layer/showcategory.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const Category = require("../../models/showcategory.model");

const addCategory = async (req, res) => {
  try {
    const categoryData = req.body;
    const category_name = categoryData.category_name;
    const existingCategory = await Category.findOne({ category_name });

    if (existingCategory) {
      const uniqueSubCats = categoryData.sub_category.filter(
        (item) =>
          !existingCategory.sub_category.some(
            (info) => item.sub_category_name === info.sub_category_name
          )
      );
      uniqueSubCats.forEach((cat) => existingCategory?.sub_category?.push(cat));
      if (uniqueSubCats?.length === 0) {
        return successResponse(
          res,
          {
            status: false,
            message: "Duplicate category names are not allowed.",
            details: existingCategory,
          },
          201
        );
      } else {
        const updateId = existingCategory._id;
        delete existingCategory[updateId];
        const updatedCategoryPayload = {
          ...existingCategory,
          sub_category: existingCategory.sub_category?.map((subCategory) => {
            const { _id, ...rest } = subCategory;
            return rest;
          }),
        };
        const updatedCategory = await CategoryBusiness.updateCategory(
          updateId,
          updatedCategoryPayload
        );
        if (Object.keys(updatedCategory).length > 0) {
          return successResponse(
            res,
            {
              message: "Category updated successfully",
              data: updatedCategory,
            },
            200
          );
        } else {
          return errorResponse(res, { message: data?.message }, 500);
        }
      }
    } else {
      const newCategory = await CategoryBusiness.addCategory(categoryData);
      return successResponse(
        res,
        { message: "Category added successfully", data: newCategory },
        201
      );
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the category", 500);
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await CategoryBusiness.getCategoryById(categoryId);
    successResponse(
      res,
      { message: "Category fetched successfully", data: category },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the category", 500);
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await CategoryBusiness.getAllCategories();
    successResponse(
      res,
      { message: "List of categories fetched successfully", data: categories },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the categories", 500);
  }
};

const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const updateData = req.body;

    // Assuming sub_category is the array of subcategories you want to check
    const newSubcategories = updateData.sub_category;

    // Check for duplicate subcategory names
    const subcategoryNames = newSubcategories.map(
      (subcategory) => subcategory.sub_category_name
    );
    const hasDuplicateSubcategoryName =
      new Set(subcategoryNames).size !== newSubcategories.length;

    if (hasDuplicateSubcategoryName) {
      errorResponse(
        res,
        "Duplicate subcategory names are not allowed. Choose unique names.",
        400
      );
      return;
    }

    // Your existing code to update the category
    const updatedCategory = await CategoryBusiness.updateCategory(
      categoryId,
      updateData
    );
    successResponse(
      res,
      { message: "Category updated successfully", data: updatedCategory },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the category", 500);
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    await CategoryBusiness.deleteCategory(categoryId);
    successResponse(res, { message: "Category deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the category", 500);
  }
};

module.exports = {
  addCategory,
  getCategoryById,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
