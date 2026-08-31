module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  extends: ['eslint:recommended', 'plugin:react/recommended', 'plugin:react-hooks/recommended'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } },
  settings: { react: { version: 'detect' } },
  rules: {
    'react/prop-types': 'off',
    'react/react-in-jsx-scope': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // These two are React Compiler-targeted rules that fire on standard,
    // legitimate patterns (async auth check on mount) in codebases that
    // aren't using the compiler. Not applicable here.
    'react-hooks/set-state-in-effect': 'off',
    'react-hooks/incompatible-library': 'off',
  },
}
