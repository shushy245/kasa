import shalev, { typeAwareRules } from 'eslint-config-shalev';

export default [
    { ignores: ['docs/**', '.nx/**', '**/.venv/**'] },

    ...shalev,

    // ── Monorepo import resolver (project-relative → consumer-side) ────────────
    {
        settings: {
            'import/resolver': {
                typescript: {
                    alwaysTryTypes: true,
                    project: ['apps/*/tsconfig.json', 'packages/*/tsconfig.json', 'tsconfig.base.json'],
                },
                node: true,
            },
        },
    },

    // ── Type-aware rules — scoped to source; projectService resolves the nearest tsconfig per file ──
    {
        files: ['{apps,packages}/*/src/**/*.ts', '{apps,packages}/*/src/**/*.tsx'],
        languageOptions: {
            parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
        },
        rules: typeAwareRules,
    },
];
