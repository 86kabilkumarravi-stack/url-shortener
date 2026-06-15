import { execSync } from 'child_process';

const port = process.argv[2] || process.env.PORT || '5000';
const platform = process.platform;

try {
  if (platform === 'win32') {
    const cmd = `netstat -ano | findstr :${port}`;
    const out = execSync(cmd, { encoding: 'utf8' }).trim();
    if (!out) {
      console.log(`No process listening on port ${port}`);
      process.exit(0);
    }
    const lines = out.split(/\r?\n/).filter(Boolean);
    const pids = new Set();
    for (const line of lines) {
      const parts = line.trim().split(/\s+/);
      const pid = parts[parts.length - 1];
      if (pid && pid !== String(process.pid)) pids.add(pid);
    }
    if (pids.size === 0) {
      console.log(`No external process to kill on port ${port}`);
      process.exit(0);
    }
    for (const pid of pids) {
      try {
        execSync(`taskkill /PID ${pid} /F`);
        console.log(`Killed process ${pid} on port ${port}`);
      } catch (e) {
        console.error(`Failed to kill PID ${pid}: ${e.message}`);
      }
    }
  } else {
    // macOS / Linux
    let out = '';
    try {
      out = execSync(`lsof -i :${port} -t`, { encoding: 'utf8' }).trim();
    } catch (e) {
      // lsof returns non-zero when no process found
    }
    if (!out) {
      console.log(`No process listening on port ${port}`);
      process.exit(0);
    }
    const pids = out.split(/\r?\n/).filter(Boolean).filter(pid => pid !== String(process.pid));
    for (const pid of pids) {
      try {
        process.kill(Number(pid), 'SIGKILL');
        console.log(`Killed process ${pid} on port ${port}`);
      } catch (e) {
        console.error(`Failed to kill PID ${pid}: ${e.message}`);
      }
    }
  }
} catch (err) {
  console.error(`Error while freeing port ${port}:`, err.message);
}
