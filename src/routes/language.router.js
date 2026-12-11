const express = require('express');
const router = express.Router();
const LanguageController = require('../controllers/language.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', LanguageController.addLanguage);
router.get('/:languageId', LanguageController.getLanguageById);
router.get('/', LanguageController.getAllLanguages);
router.put('/:languageId', LanguageController.updateLanguage);
router.delete('/:languageId', LanguageController.deleteLanguage);

module.exports = router;
