const projectSchema = require('./Project');

// Tenant ke connection par model deta hai (pehle se bana ho to wahi)
function getProjectModel(conn) {
  return conn.models.Project || conn.model('Project', projectSchema);
}

module.exports = { getProjectModel };