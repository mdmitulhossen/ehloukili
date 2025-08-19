const { spawn } = require('child_process');

console.log('Testing Next.js development server...');

const child = spawn('npx', ['next', 'dev'], {
  stdio: 'pipe',
  env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=4096' }
});

child.stdout.on('data', (data) => {
  console.log('STDOUT:', data.toString());
});

child.stderr.on('data', (data) => {
  console.log('STDERR:', data.toString());
});

child.on('close', (code) => {
  console.log(`Child process exited with code ${code}`);
});

child.on('error', (error) => {
  console.log('Error:', error);
});

// Kill after 30 seconds
setTimeout(() => {
  console.log('Killing process...');
  child.kill();
}, 30000);
