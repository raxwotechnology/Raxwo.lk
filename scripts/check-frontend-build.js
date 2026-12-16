const { readFileSync, statSync } = require('node:fs');
const { join } = require('node:path');

const dist = join(__dirname, '../frontend/dist');

try {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="\/(assets\/[^"]+\.js)"/g)];
  const styles = [...html.matchAll(/<link\b[^>]*\bhref="\/(assets\/[^"]+\.css)"/g)];

  if (!scripts.length || !styles.length) {
    throw new Error('index.html must reference the built JavaScript and CSS.');
  }

  for (const [, asset] of [...scripts, ...styles]) {
    const file = statSync(join(dist, asset), { throwIfNoEntry: false });
    if (!file?.isFile() || file.size === 0) {
      throw new Error(`Missing or empty frontend bundle: ${asset}`);
    }
  }

  console.log('Production frontend bundles verified.');
} catch (error) {
  console.error(`${error.message}\nRun npm run build:frontend and include the generated frontend/dist files in the deployment.`);
  process.exitCode = 1;
}
