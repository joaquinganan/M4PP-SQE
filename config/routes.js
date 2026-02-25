const ROUTES = {
  home: '/',
  dashboard: '/dashboard',
  magicRegistration: '/login',
  login: '/login/password',
  users: '/users',
  userDetails: (id) => `/users/${id}`,
};

module.exports = ROUTES;