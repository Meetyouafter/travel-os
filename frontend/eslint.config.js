import path from 'node:path';
import { fileURLToPath } from 'node:url';

import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const sourceRoot = fileURLToPath(new URL('./src', import.meta.url));
const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];
const layerOrder = new Map(layers.map((layer, index) => [layer, index]));

const getSlice = (filename) => {
  const relativePath = path.relative(sourceRoot, filename);
  const [layer, slice] = relativePath.split(path.sep);

  if (!layerOrder.has(layer)) {
    return null;
  }

  return {
    layer,
    slice: layer === 'app' || layer === 'shared' ? layer : slice,
    root: layer === 'app' || layer === 'shared'
      ? path.join(sourceRoot, layer)
      : path.join(sourceRoot, layer, slice ?? ''),
  };
};

const resolveImport = (filename, source) => {
  if (source.startsWith('.')) {
    return path.resolve(path.dirname(filename), source);
  }

  const aliases = {
    '@app': 'app',
    '@pages': 'pages',
    '@widgets': 'widgets',
    '@features': 'features',
    '@entities': 'entities',
    '@shared': 'shared',
  };

  for (const [alias, target] of Object.entries(aliases)) {
    if (source === alias || source.startsWith(`${alias}/`)) {
      return path.resolve(sourceRoot, target, source.slice(alias.length + 1));
    }
  }

  return null;
};

const fsdBoundaries = {
  rules: {
    boundaries: {
      meta: {
        type: 'problem',
        docs: { description: 'Enforce Feature-Sliced Design import boundaries' },
        schema: [],
        messages: {
          layer: 'FSD: {{fromLayer}} cannot import from upper layer {{toLayer}}.',
          slice: 'FSD: import another {{layer}} slice through its public API (index.ts).',
          sharedUi: 'FSD: import shared/ui/{{component}} through its public API (index.ts).',
        },
      },
      create(context) {
        const filename = context.filename;
        const sourceSlice = getSlice(filename);

        if (!sourceSlice) {
          return {};
        }

        const checkImport = (node) => {
          if (typeof node.source.value !== 'string') {
            return;
          }

          const targetPath = resolveImport(filename, node.source.value);
          const targetSlice = targetPath && getSlice(targetPath);

          if (!targetSlice) {
            return;
          }

          const [sharedSegment, component, ...internalPath] = path
            .relative(path.join(sourceRoot, 'shared'), targetPath)
            .split(path.sep);

          if (sharedSegment === 'ui' && component && internalPath.length > 0) {
            const componentRoot = path.join(sourceRoot, 'shared', 'ui', component);
            const importerPath = path.relative(componentRoot, filename);
            const isInternal = importerPath !== '..'
              && !importerPath.startsWith(`..${path.sep}`)
              && !path.isAbsolute(importerPath);
            const isPublicApi = internalPath.length === 1 && /^index\.[^/]+$/.test(internalPath[0]);

            if (!isInternal && !isPublicApi) {
              context.report({ node: node.source, messageId: 'sharedUi', data: { component } });
              return;
            }
          }

          if (layerOrder.has(sourceSlice.layer)
            && layerOrder.has(targetSlice.layer)
            && layerOrder.get(targetSlice.layer) < layerOrder.get(sourceSlice.layer)) {
            context.report({
              node: node.source,
              messageId: 'layer',
              data: { fromLayer: sourceSlice.layer, toLayer: targetSlice.layer },
            });
            return;
          }

          if (sourceSlice.layer !== targetSlice.layer
            || sourceSlice.slice === targetSlice.slice
            || sourceSlice.layer === 'shared') {
            return;
          }

          const targetRelativePath = path.relative(targetSlice.root, targetPath);
          if (targetRelativePath && !/^index\.[^/]+$/.test(targetRelativePath)) {
            context.report({
              node: node.source,
              messageId: 'slice',
              data: { layer: targetSlice.layer },
            });
          }
        };

        return {
          ImportDeclaration: checkImport,
          ImportExpression: checkImport,
          ExportNamedDeclaration: (node) => node.source && checkImport(node),
          ExportAllDeclaration: checkImport,
        };
      },
    },
  },
};

const jsxPropOrder = {
  rules: {
    order: {
      meta: {
        type: 'layout',
        fixable: 'code',
        docs: { description: 'Order JSX props by their semantic prefix' },
        schema: [],
        messages: {
          order: 'Sort props alphabetically within regular, has*, is*, on*, and handle* groups.',
        },
      },
      create(context) {
        const getRank = (name) => {
          if (name.startsWith('has')) return 1;
          if (name.startsWith('is')) return 2;
          if (name.startsWith('on')) return 3;
          if (name.startsWith('handle')) return 4;
          return 0;
        };

        return {
          JSXOpeningElement(node) {
            let previousRank = 0;
            let previousName = '';
            let isOutOfOrder = false;

            for (const attribute of node.attributes) {
              if (attribute.type !== 'JSXAttribute' || attribute.name.type !== 'JSXIdentifier') {
                continue;
              }

              const rank = getRank(attribute.name.name);
              const name = attribute.name.name.toLowerCase();
              if (rank < previousRank || (rank === previousRank && name < previousName)) {
                isOutOfOrder = true;
                break;
              }

              previousRank = rank;
              previousName = name;
            }

            if (isOutOfOrder) {
              context.report({
                node,
                messageId: 'order',
                fix(fixer) {
                  const attributes = node.attributes.filter(
                    attribute => attribute.type === 'JSXAttribute',
                  );
                  const source = context.sourceCode;
                  const first = attributes[0];
                  const last = attributes.at(-1);
                  const text = source.text;
                  const prefix = text.slice(node.range[0], first.range[0]);
                  const suffix = text.slice(last.range[1], node.range[1]);
                  const sorted = [...attributes].sort((left, right) => {
                    const leftName = left.name.name;
                    const rightName = right.name.name;
                    const rankDifference = getRank(leftName) - getRank(rightName);
                    return rankDifference || leftName.toLowerCase().localeCompare(
                      rightName.toLowerCase(),
                    );
                  });
                  const blocks = new Map(attributes.map((attribute, index) => {
                    const end = attributes[index + 1]?.range[0] ?? last.range[1];
                    return [attribute, text.slice(attribute.range[0], end)];
                  }));

                  return fixer.replaceTextRange(
                    [node.range[0], node.range[1]],
                    prefix + sorted.map(attribute => blocks.get(attribute)).join('') + suffix,
                  );
                },
              });
            }
          },
        };
      },
    },
  },
};

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx}'],
    plugins: {
      '@stylistic': stylistic,
      'simple-import-sort': simpleImportSort,
      fsd: fsdBoundaries,
      'jsx-prop-order': jsxPropOrder,
    },
    rules: {
      'arrow-body-style': ['error', 'as-needed'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/indent': ['error', 2],
      '@stylistic/jsx-indent-props': ['error', 2],
      '@stylistic/jsx-quotes': ['error', 'prefer-single'],
      '@stylistic/max-len': ['error', { code: 100 }],
      '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxEOF: 1 }],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'always'],
      'simple-import-sort/imports': ['error', {
        groups: [
          ['^\\u0000'],
          ['^node:'],
          ['^(?!@(?:app|pages|widgets|features|entities|shared)(?:/|$))@?\\w'],
          ['^@(?:app|pages|widgets|features|entities|shared)(?:/|$)'],
          ['^\\.'],
          ['^.+\\.(?:css|s[ac]ss|less|styl)(?:\\?.*)?\\u0000?$'],
        ],
      }],
      'simple-import-sort/exports': 'error',
      'fsd/boundaries': 'error',
      'jsx-prop-order/order': 'error',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['**/*.tsx'],
    plugins: {
      react,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'react/function-component-definition': ['error', {
        namedComponents: 'arrow-function',
        unnamedComponents: 'arrow-function',
      }],
    },
  },
]);
