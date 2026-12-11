const express = require('express');
const router = express.Router();
const CategoryController = require('../controllers/showcategory.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', CategoryController.addCategory);
router.get('/:categoryId', CategoryController.getCategoryById);
router.get('/', CategoryController.getAllCategories);
router.put('/:categoryId', CategoryController.updateCategory);
router.delete('/:categoryId', CategoryController.deleteCategory);

module.exports = router;
