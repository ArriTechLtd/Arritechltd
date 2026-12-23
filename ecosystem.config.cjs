// PM2 runs as root on this server; the app itself runs as the site user.
const base = '/home/arritechltd.com';

module.exports = {
  apps: [
    {
      name: 'arritechltd-web',
      cwd: base,
      script: `${base}/current/server/entry.mjs`,
      interpreter: '/opt/node24/bin/node',
      node_args: `--env-file-if-exists=${base}/app/.env`,
      exec_mode: 'fork',
      instances: 1,
      uid: 'arrit1346',
      gid: 'arrit1346',
      env: { NODE_ENV: 'production', HOST: '127.0.0.1', PORT: '3010', HOME: base },
      max_memory_restart: '400M',
      kill_timeout: 5000,
      time: true,
    },
  ],
};
