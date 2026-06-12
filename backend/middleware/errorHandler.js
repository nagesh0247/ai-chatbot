const errorHandler = (err, req, res, next) => {
  console.error('Error occurred:', err.stack || err.message);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: err.code || 'INTERNAL_SERVER_ERROR'
  });
};

module.exports = errorHandler;
