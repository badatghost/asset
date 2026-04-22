module.exports = {
  root: true,
  env: {
    node: {
      browser: true,
      es6: true,
      node: true
    }
  },
  extends: [
    'plugin:vue/essential',
    'eslint:recommended'
  ],
  parserOptions: {
    parser: 'babel-eslint',
    ecmaVersion: 2020,
    sourceType: 'module'
  },
  rules: {
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-unused-vars': 'off',
    'vue/no-unused-components': 'off',
    'vue/multi-word-component-names': 'off',
    'vue/require-default-prop': 'off',
    'vue/require-explicit-emits': 'off',
    'vue/no-template-target-blank': 'off',
    'no-prototype-builtins': 'off',
    'no-case-declarations': 'off',
    'no-fallthrough': 'off',
    'no-empty': 'off'
  }
}
