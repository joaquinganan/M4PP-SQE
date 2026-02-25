const API = {
  login: '/api/auth/login',
  users: '/api/users',
  userById: (id) => `/api/users/${id}`,
};

module.exports = API;