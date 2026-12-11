const express = require('express');
const router = express.Router();
const ResumeController = require('../controllers/resume.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', ResumeController.addResume);
router.get('/:resumeId', ResumeController.getResumeById);
router.get('/', ResumeController.getAllResumes);
router.put('/:resumeId', ResumeController.updateResume);
router.delete('/:resumeId', ResumeController.deleteResume);

module.exports = router;
