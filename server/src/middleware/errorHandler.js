// server/src/middleware/errorHandler.js
// Central error handler: logs the error and returns a generic 500 response.
function errorHandler(err, req, res, next) {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
  }
  
  module.exports = errorHandler;
  