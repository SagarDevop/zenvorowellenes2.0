const http = require('http');
const https = require('https');

const DEFAULT_INTERVAL_MINUTES = 14; // Before Render's 15-minute inactivity sleep
const REQUEST_TIMEOUT_MS = 10000;

let pingTimer = null;

/**
 * Resolves the external URL to ping so Render's edge router registers inbound activity.
 * Priority: SELF_PING_URL -> RENDER_EXTERNAL_URL (auto-injected by Render) -> BACKEND_URL
 */
const resolvePingTarget = () => {
  const rawBase = (
    process.env.SELF_PING_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    process.env.BACKEND_URL ||
    ''
  ).trim();

  if (!rawBase) return null;

  const normalized = rawBase.replace(/\/+$/, '');
  if (
    normalized.endsWith('/ping') ||
    normalized.endsWith('/api/v1/ping') ||
    normalized.endsWith('/api/v1/health') ||
    normalized.endsWith('/api/v1/keep-alive')
  ) {
    return normalized;
  }

  return `${normalized}/api/v1/ping`;
};

const sendPing = (targetUrl) => {
  const startedAt = Date.now();
  try {
    const parsedUrl = new URL(targetUrl);
    const client = parsedUrl.protocol === 'https:' ? https : http;

    const req = client.get(
      targetUrl,
      {
        timeout: REQUEST_TIMEOUT_MS,
        headers: {
          'User-Agent': 'Zenvoro-Self-Ping/1.0',
          Accept: 'application/json'
        }
      },
      (res) => {
        res.resume();
        const elapsed = Date.now() - startedAt;
        console.log(`[KeepAlive] Self-ping -> ${targetUrl} | Status: ${res.statusCode} (${elapsed}ms)`);
      }
    );

    req.on('timeout', () => {
      console.warn(`[KeepAlive] Self-ping timeout after ${REQUEST_TIMEOUT_MS}ms -> ${targetUrl}`);
      req.destroy();
    });

    req.on('error', (err) => {
      console.warn(`[KeepAlive] Self-ping failed (${err.message}) -> ${targetUrl}`);
    });
  } catch (err) {
    console.warn(`[KeepAlive] Invalid self-ping URL '${targetUrl}': ${err.message}`);
  }
};

/**
 * Starts the 14-minute self-ping scheduler to help prevent Render free-tier sleep.
 * Returns a cleanup function that stops the interval.
 */
const startKeepAlive = () => {
  if (process.env.DISABLE_SELF_PING === 'true') {
    console.log('[KeepAlive] Self-ping disabled via DISABLE_SELF_PING=true.');
    return () => {};
  }

  const targetUrl = resolvePingTarget();
  if (!targetUrl) {
    console.log(
      '[KeepAlive] Self-ping standby (set SELF_PING_URL or deploy on Render where RENDER_EXTERNAL_URL is auto-provided).'
    );
    return () => {};
  }

  const parsedMinutes = Number(process.env.SELF_PING_INTERVAL_MINUTES);
  const intervalMinutes = Number.isFinite(parsedMinutes) && parsedMinutes > 0
    ? parsedMinutes
    : DEFAULT_INTERVAL_MINUTES;
  const intervalMs = intervalMinutes * 60 * 1000;

  if (pingTimer) {
    clearInterval(pingTimer);
  }

  console.log(`[KeepAlive] Self-ping scheduled every ${intervalMinutes} min -> ${targetUrl}`);

  pingTimer = setInterval(() => {
    sendPing(targetUrl);
  }, intervalMs);

  if (typeof pingTimer.unref === 'function') {
    pingTimer.unref();
  }

  return () => {
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
  };
};

module.exports = { startKeepAlive, sendPing, resolvePingTarget };
