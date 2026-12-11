const express = require('express');
const router = express.Router();
const TemplateController = require('../controllers/template.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', TemplateController.addTemplate);
router.get('/:templateId', TemplateController.getTemplateById);
router.get('/', TemplateController.getAllTemplates);
router.put('/:templateId', TemplateController.updateTemplate);
router.delete('/:templateId', TemplateController.deleteTemplate);

module.exports = router;
