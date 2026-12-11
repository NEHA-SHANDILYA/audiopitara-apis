const categoryBusiness = require('../../business.layer/category.business');

const createCategory = async (req, res) => {
    try {
      const categoriesData = req.body; 
      const category_name = categoriesData.category_name;
      const existingCategory = await Category.findOne({ category_name });
      if(existingCategory){
      if (existingCategory.category_name === category_name) {
        return errorResponse(res, 'Category already exists . ', 200);
      }
      if (!Array.isArray(categoriesData)) {
        return res.status(400).json({ error: 'Invalid request. Expecting an array of categories.' });
      }
    }
  
      const createdCategories = await Promise.all(
        categoriesData.map(async (categoryData) => {
          return await categoryBusiness.createCategory(categoryData);
        })
      );
  
      res.status(201).json(createdCategories);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  

const getCategoryById = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const category = await categoryBusiness.getCategoryById(categoryId);
    if (!category) {
      res.status(404).json({ error: 'Category not found' });
    } else {
      res.json(category);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryBusiness.getAllCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const categoryData = req.body;
    const category = await categoryBusiness.updateCategory(categoryId, categoryData);
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    await categoryBusiness.deleteCategory(categoryId);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createCategory,
  getCategoryById,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
