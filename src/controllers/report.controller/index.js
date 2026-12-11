const ReportBusiness = require("../../business.layer/report.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");

// Add Report Controller
// async function addReportController(req, res) {
//     try {
//         const reportData = req.body;
//         const report = await ReportBusiness.createReport(reportData);
//         return successResponse(res, 'You have marked this comment as inappropriate. We will take appropriate action on this.', 201);
//     } catch (error) {
//         return errorResponse(res, error.message, 400);
//     }
// }

async function addReportController(req, res) {
  try {
    const reportData = req.body;
    const report = await ReportBusiness.createReport(reportData);

    return successResponse(
      res,
      {
        message:
          "You have marked this comment as inappropriate. We will take appropriate action on this.",
        report,
      },
      201
    );
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
}

// Get All Reports Controller
async function getAllReportsController(req, res) {
  try {
    const reports = await ReportBusiness.fetchAllReports();
    return successResponse(res, reports); // Success with default status code 200
  } catch (error) {
    return errorResponse(res, error.message, 500); // Internal server error
  }
}

// Get Report by ID Controller
async function getReportByIdController(req, res) {
  try {
    const { id } = req.params;
    const report = await ReportBusiness.fetchReportById(id);
    if (!report) {
      return errorResponse(res, "Report not found", 404); // Report not found with status code 404
    }
    return successResponse(res, report); // Success with default status code 200
  } catch (error) {
    return errorResponse(res, error.message, 500); // Internal server error
  }
}

// Delete Report by ID Controller
async function deleteReportByIdController(req, res) {
  try {
    const { id } = req.params;
    const report = await ReportBusiness.removeReportById(id);
    if (!report) {
      return errorResponse(res, "Report not found", 404); // Report not found with status code 404
    }
    return successResponse(res, "Report deleted successfully"); // Success with default status code 200
  } catch (error) {
    return errorResponse(res, error.message, 500); // Internal server error
  }
}

module.exports = {
  addReportController,
  getAllReportsController,
  getReportByIdController,
  deleteReportByIdController,
};
