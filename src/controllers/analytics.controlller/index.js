const analyticsBusiness = require("../../business.layer/analytics.buisness");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");

const getAllEvents = async (req, res) => {
  try {
    const startDate = req.body.start_date;
    const endDate = req.body.end_date;
    const allEvents = await analyticsBusiness.getAllAnalyticsEvents(
      startDate,
      endDate
    );
    successResponse(res, { ...allEvents }, 200);
  } catch (error) {
    errorResponse(res, error.message, 500);
  }
};

module.exports = {
  getAllEvents,
};
