const express = require('express');
const router = express.Router();
const TypesController = require('../controllers/types.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);


router.post('/', TypesController.addTypes);
router.get('/:typesId', TypesController.getTypesById);
router.get('/', TypesController.getAllTypes);
router.put('/:typesId', TypesController.updateTypes);
router.delete('/:typesId', TypesController.deleteTypes);

module.exports = router;
