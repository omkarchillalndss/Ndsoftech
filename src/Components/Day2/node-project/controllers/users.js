const logger = require('../utils/logger');

exports.getUsers = (req, res) => {
  logger('GET /users called');
  res.json({ message: 'List of users' });
};