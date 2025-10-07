const globals = require("globals");

module.exports = [
  // Archivos/dirs a ignorar
  { ignores: ["node_modules/**", "db/*.json"] },

  // Reglas generales para Node
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        ...globals.node
      }
    },
    rules: {
      "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
      "no-undef": "error",
      "no-console": "off"
    }
  },

  // Overrides para tests (habilita globals de Jest)
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest
      }
    }
  }
];
