/**
 * JAW-9705 ESLint entry. The project uses ESLint 9 flat config in eslint.config.js.
 * npm run lint invokes ESLint against src with the flat config (intentional migration).
 */
module.exports = {
  root: true,
  ignorePatterns: ['dist', 'node_modules'],
};
