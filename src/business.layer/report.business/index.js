const ReportDAL = require("../../dal/report.dal");


// Add Report
async function createReport(reportData) {
    const { user_id, review_id, reply_id } = reportData;
    
    // Check for existing report
    const existingReport = await ReportDAL.checkDuplicateReport(user_id, review_id, reply_id);
    
    if (existingReport) {
        throw new Error('You have already marked this comment as inappropriate.');
    }

    // If no duplicate, proceed with saving the new report
    return await ReportDAL.addReport(reportData);
}


// Get all Reports
async function fetchAllReports() {
    return await ReportDAL.getAllReports();
}

// Get Report by ID
async function fetchReportById(id) {
    const report = await ReportDAL.getReportById(id);
    if (!report) {
        throw new Error('Report not found');
    }
    return report;
}

// Delete Report by ID
async function removeReportById(id) {
    const report = await ReportDAL.deleteReportById(id);
    if (!report) {
        throw new Error('Report not found');
    }
    return report;
}

module.exports = {
    createReport,
    fetchAllReports,
    fetchReportById,
    removeReportById
};