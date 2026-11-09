import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('==================================================');
console.log('🚀 Starting Kumar Coaching Classes Full-Stack App...');
console.log('==================================================');

const nodePath = `/tmp/node/bin:/home/aditya-kumar/.local/node/bin:${process.env.PATH}`;

const serverProc = spawn('npm', ['start'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PATH: nodePath },
});

const clientProc = spawn('npm', ['run', 'dev', '--', '--host', '0.0.0.0', '--port', '3000'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PATH: nodePath },
});

const cleanup = () => {
  console.log('\nStopping servers...');
  serverProc.kill();
  clientProc.kill();
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

