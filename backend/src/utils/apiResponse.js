export const success = (res, statusCode, data = null, message = 'OK') => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

export const failure = (res, statusCode, message, details = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    details
  });
};
