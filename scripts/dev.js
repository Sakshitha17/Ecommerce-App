import { spawn } from 'node:child_process';

const processes = [
  { name: 'backend', args: ['run', 'dev', '--workspace', 'backend'] },
  { name: 'frontend', args: ['run', 'dev', '--workspace', 'frontend'] }
];

const children = processes.map(({ name, args }) => {
  const child = spawn('npm', args, {
    stdio: 'inherit',
    shell: true
  });

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`${name} exited with code ${code}`);
      process.exitCode = code;
    }
  });

  return child;
});

const shutdown = () => {
  for (const child of children) {
    child.kill('SIGTERM');
  }
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
