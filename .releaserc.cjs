const plugins = [
  "@semantic-release/commit-analyzer",
  "@semantic-release/release-notes-generator"
];

if (process.env.NPM_TOKEN) {
  plugins.push([
    "@semantic-release/npm",
    {
      pkgRoot: "packages/apps-config/build"
    }
  ]);
}

plugins.push([
  "@semantic-release/github",
  {
    labels: false
  }
]);

module.exports = {
  branches: ["main"],
  tagFormat: "apps-config-v${version}",
  plugins
};
