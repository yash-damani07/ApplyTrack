// Central error handler for the whole API.
// Converts thrown errors / next(err) calls into the JSON shape the
// frontend expects: { success: false, message: "..." }
// Stack traces and internal details are never sent to the client.

const errorMiddleware = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // Mongoose validation failed (e.g. missing company, negative salary)
  if (err?.name === "ValidationError" && err.errors) {
    const message = Object.values(err.errors)
      .map((fieldError) => fieldError.message)
      .join(", ");

    return res.status(400).json({
      success: false,
      message: message || "Validation failed"
    });
  }

  // Malformed value (e.g. an id that is not a valid ObjectId)
  if (err?.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid value for '${err.path}': ${err.value}`
    });
  }

  // Duplicate key in MongoDB
  if (err?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A record with these values already exists"
    });
  }

  // express.json() could not parse the request body
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in request body"
    });
  }

  // express.json() payload size limit exceeded
  if (err?.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "Request payload is too large"
    });
  }

  const rawStatus = Number.isInteger(err?.status)
    ? err.status
    : Number.isInteger(err?.statusCode)
      ? err.statusCode
      : 500;

  // Clamp to the valid HTTP error range so a pathological status value
  // can never make Node throw inside the error handler itself.
  const status = rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;

  if (status >= 500) {
    console.error(err);
  }

  return res.status(status).json({
    success: false,
    // Only expose the message for client errors; hide internals on 5xx
    message: status < 500 ? err.message || "Request failed" : "Internal server error"
  });
};

export default errorMiddleware;
