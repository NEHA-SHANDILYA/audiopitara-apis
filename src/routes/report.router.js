const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/report.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);


// Add Report
router.post('/', ReportController.addReportController);

// Get All Reports
router.get('/allReport', ReportController.getAllReportsController);

// Get Report by ID
router.get('/:id', ReportController.getReportByIdController);

// Delete Report by ID
router.delete('/:id', ReportController.deleteReportByIdController);




module.exports = router;
