// Saari permissions ek jagah. Format: resource:action
const ALL_PERMISSIONS = [
  'project:read',
  'project:create',
  'project:delete',
  'user:read',
  'user:create',
  'billing:edit',
];

// Har role ko kaunsi permissions milti hain
const ROLE_PERMISSIONS = {
  admin: ALL_PERMISSIONS,
  manager: ['project:read', 'project:create'],
  viewer: ['project:read'],
};

const ROLES = Object.keys(ROLE_PERMISSIONS);

function permissionsFor(role) {
  return ROLE_PERMISSIONS[role] || [];
}

module.exports = { ALL_PERMISSIONS, ROLE_PERMISSIONS, ROLES, permissionsFor };