/**
 * Constants for TopicLoop Backend
 */

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized. Please login.',
  INVALID_TOKEN: 'Invalid or expired token.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  USER_NOT_FOUND: 'User not found.',
  TOPIC_NOT_FOUND: 'Topic not found.',
  COMMENT_NOT_FOUND: 'Comment not found.',
  EMAIL_ALREADY_EXISTS: 'Email already registered.',
  INVALID_EMAIL: 'Invalid email format.',
  PASSWORD_TOO_SHORT: 'Password must be at least 6 characters.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  INTERNAL_ERROR: 'Internal server error.',
};

const SUCCESS_MESSAGES = {
  REGISTERED: 'User registered successfully.',
  LOGGED_IN: 'Logged in successfully.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  PROFILE_RETRIEVED: 'Profile retrieved successfully.',
  TOPIC_CREATED: 'Topic created successfully.',
  TOPIC_UPDATED: 'Topic updated successfully.',
  TOPIC_DELETED: 'Topic deleted successfully.',
  TOPIC_LIKED: 'Topic liked successfully.',
  TOPIC_UNLIKED: 'Like removed successfully.',
  COMMENT_CREATED: 'Comment created successfully.',
  COMMENTS_RETRIEVED: 'Comments retrieved successfully.',
  RECOMMENDATIONS_RETRIEVED: 'Recommendations retrieved successfully.',
};

const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

const JWT_CONFIG = {
  EXPIRY: '7d',
};

const PASSWORD_CONFIG = {
  MIN_LENGTH: 6,
  MAX_LENGTH: 50,
};

const USER_CONFIG = {
  NAME_MIN: 2,
  NAME_MAX: 100,
};

const TOPIC_CONFIG = {
  TITLE_MIN: 3,
  TITLE_MAX: 200,
  DESCRIPTION_MIN: 10,
  DESCRIPTION_MAX: 5000,
  CATEGORY_MIN: 2,
  CATEGORY_MAX: 50,
};

const COMMENT_CONFIG = {
  CONTENT_MIN: 1,
  CONTENT_MAX: 5000,
};

module.exports = {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  PAGINATION,
  JWT_CONFIG,
  PASSWORD_CONFIG,
  USER_CONFIG,
  TOPIC_CONFIG,
  COMMENT_CONFIG,
};
