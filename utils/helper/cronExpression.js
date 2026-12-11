const { convertTo24HourFormat } = require("./hourConverter");

const getCronExpression = (scheduleType, publish_time, day, month) => {
  const parsedDay = day?.includes(",") ? day : scheduleType?.toLowerCase() === "biweekly" && !day?.includes(",") ? "5,0" : parseInt(day, 10);
  const parsedMonth = parseInt(month);
  const [time, period] = publish_time.split(" ");
  const [hour, minute] = time.split(":");
  const hour24 = convertTo24HourFormat(hour, period);

  switch (scheduleType?.toLowerCase()) {
    case "daily":
      return `${minute} ${hour24} * * *`;
    case "weekly":
      return `${minute} ${hour24} * * ${parsedDay}`;
    case "biweekly":
      return `${minute} ${hour24} * * ${parsedDay}`;
    default:
      throw new Error("Invalid schedule type");
  }
};

module.exports = { getCronExpression };
