class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ApiError';
  }
}

const throwBadRequest = (message) => {
  throw new ApiError(message, 400);
};

const throwUnauthorized = (message = 'Unauthorized') => {
  throw new ApiError(message, 401);
};

const throwForbidden = (message = 'Forbidden') => {
  throw new ApiError(message, 403);
};

const throwNotFound = (message = 'Not found') => {
  throw new ApiError(message, 404);
};

const throwConflict = (message = 'Conflict') => {
  throw new ApiError(message, 409);
};

const throwInternalError = (message = 'Internal server error') => {
  throw new ApiError(message, 500);
};

module.exports = {
  ApiError,
  throwBadRequest,
  throwUnauthorized,
  throwForbidden,
  throwNotFound,
  throwConflict,
  throwInternalError,
};
