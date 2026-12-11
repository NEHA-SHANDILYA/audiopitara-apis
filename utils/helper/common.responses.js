const sendSuccessResponse = (res, data) => {
  const successResponse = {
    status: true,
    ReturnMessage: "Response generated successfully",
    data: data
  };

  res.json(successResponse);
};

const sendErrorResponse = (res, statusCode, message) => {
  const errorResponse = {
    status: false,
    ReturnMessage: "error-response",
    error: message,
    data: null
  };

  res.status(statusCode).json(errorResponse);
};

module.exports = {
  sendSuccessResponse,
  sendErrorResponse,
};
