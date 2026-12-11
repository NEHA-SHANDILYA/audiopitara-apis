const moment = require("moment");
const { google } = require("googleapis");
const keyFile = require("../../config/analytics/audio-pitara-app-8a12c8255cf4.json");

const auth = new google.auth.GoogleAuth({
  keyFile: "src/config/analytics/audio-pitara-app-8a12c8255cf4.json",
  scopes: ["https://www.googleapis.com/auth/analytics.readonly"],
});

const propertyID = 407805135;

const getAllAnalyticsEvents = async (startDate, endDate) => {
  try {
    const analyticsDataClient = google.analyticsdata({
      version: "v1beta",
      auth: await auth.getClient(),
    });
    const request = {
      dateRanges: [
        {
          startDate: `${startDate || moment(new Date()).format("YYYY-MM-DD")}`,
          endDate: `${endDate || moment(new Date()).format("YYYY-MM-DD")}`,
        },
      ],
      dimensions: [
        {
          name: "eventName",
        },
      ],
      metrics: [
        {
          name: "activeUsers",
        },
        {
          name: "conversions",
        },
        {
          name: "eventCount",
        },
        {
          name: "eventCountPerUser",
        },
        {
          name: "engagementRate",
        },
      ],
    };
    const analytics = await analyticsDataClient.properties.runReport({
      property: `properties/${process.env.PROPERTY_ID || propertyID}`,
      requestBody: {
        ...request,
      },
    });
    const analyticsRes = analytics.data;
    return analyticsRes;
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = {
  getAllAnalyticsEvents,
};
