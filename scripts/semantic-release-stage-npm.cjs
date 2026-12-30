const { execFileSync } = require('node:child_process');
const path = require('node:path');

module.exports = {
  publish: async ({ pkgRoot }, { cwd, env, logger, nextRelease }) => {
    const packagePath = path.resolve(cwd, pkgRoot);

    logger.log(`Staging @polkagate/apps-config@${nextRelease.version} on npm for approval`);

    execFileSync('npm', ['stage', 'publish', packagePath, '--access', 'public'], {
      cwd,
      env,
      stdio: 'inherit'
    });
  }
};
