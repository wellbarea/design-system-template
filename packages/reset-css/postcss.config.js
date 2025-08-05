module.exports = {
  plugins: [
    require("postcss-import"),
    require("postcss-nested"),
    require("autoprefixer"),
    require("cssnano")({
      preset: "default",
    }),
  ],
  rules: {
    "block-no-empty": true,
    "at-rule-empty-line-before": "always",
  },
};
