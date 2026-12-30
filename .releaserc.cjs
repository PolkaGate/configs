const plugins = [
  "@semantic-release/commit-analyzer",
  "@semantic-release/release-notes-generator",
  [
    "@semantic-release/npm",
    {
      npmPublish: false,
      pkgRoot: "packages/apps-config/build"
    }
  ],
  [
    "./scripts/semantic-release-stage-npm.cjs",
    {
      pkgRoot: "packages/apps-config/build"
    }
  ],
  [
    "@semantic-release/github",
    {
      labels: false
    }
  ]
];

module.exports = {
  branches: ["main"],
  tagFormat: "apps-config-v${version}",
  plugins
};
