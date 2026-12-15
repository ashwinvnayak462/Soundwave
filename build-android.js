const { spawnSync } = require('child_process');
const path = require('path');

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    ...options
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}

run('npm', ['run', 'build:web'], { cwd: __dirname });
run('npx', ['cap', 'sync', 'android'], { cwd: __dirname });

const androidDir = path.join(__dirname, 'android');
if (process.platform === 'win32') {
  run('gradlew.bat', ['assembleDebug'], { cwd: androidDir });
} else {
  run('bash', ['gradlew', 'assembleDebug'], { cwd: androidDir });
}
