const { Report } = require("../models/report.model");


async function addReport(reportData) {
    const report = new Report(reportData);
    return await report.save();
}

async function checkDuplicateReport(user_id, review_id, reply_id) {
    const query = { user_id, review_id };
    if (reply_id) {
        query.reply_id = reply_id;
    } else {
        query.reply_id = { $exists: false }; 
    }
    return await Report.findOne(query); 
}


// Get all Reports
async function getAllReports() {
    return await Report.find();
}

// Get Report by ID
async function getReportById(id) {
    return await Report.findById(id);
}

// Delete Report by ID
async function deleteReportById(id) {
    return await Report.findByIdAndDelete(id);
}

module.exports = {
    addReport,
    checkDuplicateReport,
    getAllReports,
    getReportById,
    deleteReportById
};