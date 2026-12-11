const successResponse = (res, result, statusCode = 200) => {
  res.status(statusCode).json({ status: true, statusCode: 200, result });
};

const errorResponse = (res, message, statusCode = 500) => {
  res.status(statusCode).json({ status: false, statusCode: 500, message });
};

module.exports = { successResponse, errorResponse };
