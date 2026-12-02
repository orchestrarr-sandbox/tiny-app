// ESLint 9 needs a flat config file to run at all. No rules are enabled
// beyond ESLint's built-in defaults; this only declares the sources as
// CommonJS (Node) so they parse correctly.
module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      ecmaVersion: "latest",
      globals: { require: "readonly", module: "writable", process: "readonly", console: "readonly", __dirname: "readonly" },
    },
  },
];
