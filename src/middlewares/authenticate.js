const { verifyToken } = require('../utils/jwt');
const { throwUnauthorized } = require('../utils/errors');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throwUnauthorized('Authorization header is missing');
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer') {
      throwUnauthorized('Invalid authorization scheme');
    }

    if (!token) {
      throwUnauthorized('Token is missing');
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      throwUnauthorized('Invalid or expired token');
    }

    req.user = { id: decoded.userId };
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticate;
