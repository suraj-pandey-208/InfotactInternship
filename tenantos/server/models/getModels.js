const projectSchema = require('./Project');
const userSchema = require('./User');

function getProjectModel(conn) {
  return conn.models.Project || conn.model('Project', projectSchema);
}

function getUserModel(conn) {
  return conn.models.User || conn.model('User', userSchema);
}

module.exports = { getProjectModel, getUserModel };