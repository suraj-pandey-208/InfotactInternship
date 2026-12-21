const projectSchema = require('./Project');

function getProjectModel(conn) {
  return conn.models.Project || conn.model('Project', projectSchema);
}

module.exports = { getProjectModel };