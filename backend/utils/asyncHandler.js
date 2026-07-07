// Wraps an async route handler so any thrown error / rejected promise
// is automatically passed to Express's error middleware instead of
// crashing the server or hanging the request.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
