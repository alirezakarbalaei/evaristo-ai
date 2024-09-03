module.exports = {
  env: {
    browser: true,
    es6: true,
    jest: true
  },
  extends: ['next/core-web-vitals', 'airbnb-typescript', 'plugin:sonarjs/recommended', 'prettier', 'plugin:storybook/recommended'],
  plugins: ['sonarjs', 'prettier'],
  ignorePatterns: ['node_modules/', 'config'],
  parserOptions: {
    ecmaVersion: 6,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true
    },
    createDefaultProgram: true,
    project: './tsconfig.json',
    parser: '@typescript-eslint/parser'
  },
  rules: {
    'react/no-unescaped-entities': 'off',
    '@next/next/no-page-custom-font': 'off',
    semi: ['error', 'always'],
    quotes: ['warn', 'single'],
    curly: [2, 'all'],
    'react/jsx-filename-extension': [1, {
      extensions: ['.js', '.ts', '.tsx']
    }],
    'jsx-a11y/no-static-element-interactions': 'off',
    'jsx-a11y/no-noninteractive-element-interactions': 'off',
    'jsx-a11y/click-events-have-key-events': 'off',
    'react/no-array-index-key': 'off',
    'no-use-before-define': 'off',
    'import/no-extraneous-dependencies': ['error', {
      packageDir: __dirname
    }],
    'import/order': ['error', {
      groups: ['builtin', 'external', 'parent', 'sibling', 'index'],
      pathGroups: [{
        pattern: 'react*',
        group: 'external',
        position: 'before'
      }, {
        pattern: '@/**/*',
        group: 'parent',
        position: 'before'
      }, {
        pattern: '*.css',
        group: 'index',
        patternOptions: {
          matchBase: true
        },
        position: 'after'
      }],
      pathGroupsExcludedImportTypes: ['builtin'],
      'newlines-between': 'never',
      alphabetize: {
        order: 'asc',
        caseInsensitive: true
      }
    }],
    'import/newline-after-import': ['error', {
      count: 1
    }],
    'sort-imports': ['error', {
      ignoreCase: true,
      ignoreDeclarationSort: true,
      ignoreMemberSort: false
    }],
    'no-param-reassign': [2, {
      props: false
    }],
    'react/jsx-props-no-spreading': 'off',
    'import/prefer-default-export': 'off',
    'linebreak-style': 'off',
    'no-nested-ternary': 'off',
    camelcase: 'off',
    'import/extensions': ['error', 'ignorePackages', {
      js: 'never',
      ts: 'never',
      tsx: 'never',
      jsx: 'never'
    }],
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'no-console': ['warn', {
      allow: ['warn', 'error']
    }],
    'no-unused-expressions': ['error', {
      allowShortCircuit: true,
      allowTernary: true
    }],
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'default-param-last': 'off',
    '@typescript-eslint/default-param-last': ['off'],
    'react/require-default-props': 'off',
    'no-unused-vars': 'warn',
    '@typescript-eslint/no-unused-vars': 'warn',
    'react/function-component-definition': [2, {
      namedComponents: ['function-declaration', 'arrow-function']
    }],
    'arrow-body-style': 'warn'
  },
  overrides: [{
    files: ['*.ts'],
    parser: '@typescript-eslint/parser',
    extends: ['plugin:@typescript-eslint/recommended'],
    plugins: ['@typescript-eslint']
  }]
};