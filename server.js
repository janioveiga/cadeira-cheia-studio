import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, 'dist');
const INDEX_FILE = path.join(DIST_DIR, 'index.html');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

function getCacheControl(urlPath) {
  if (urlPath.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (urlPath.startsWith('/images/')) {
    return 'public, max-age=604800, stale-while-revalidate=86400';
  }
  return 'no-cache';
}

function getSecurityHeaders() {
  return {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  };
}

async function resolveFilePath(requestUrl) {
  const parsed = new URL(requestUrl, 'http://localhost');
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(parsed.pathname);
  } catch {
    return { status: 400, filePath: null, urlPath: '/' };
  }

  const normalized = path.posix.normalize(decodedPath);
  const relative = normalized.replace(/^\/+/, '');
  const candidate = path.resolve(DIST_DIR, relative);

  if (!candidate.startsWith(DIST_DIR + path.sep) && candidate !== DIST_DIR) {
    return { status: 403, filePath: null, urlPath: normalized };
  }

  if (normalized === '/' || normalized === '') {
    return { status: 200, filePath: INDEX_FILE, urlPath: '/index.html' };
  }

  try {
    const stat = await fs.stat(candidate);
    if (stat.isFile()) {
      return { status: 200, filePath: candidate, urlPath: normalized };
    }
    const nestedIndex = path.join(candidate, 'index.html');
    const nestedStat = await fs.stat(nestedIndex);
    if (nestedStat.isFile()) {
      return { status: 200, filePath: nestedIndex, urlPath: normalized };
    }
  } catch {
    // Missing asset with an explicit file extension returns 404; routes fall back to SPA index.html.
    if (path.extname(normalized)) {
      return { status: 404, filePath: null, urlPath: normalized };
    }
  }

  return { status: 200, filePath: INDEX_FILE, urlPath: '/index.html' };
}

const server = http.createServer(async (req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, {
      'Content-Type': 'text/plain; charset=utf-8',
      Allow: 'GET, HEAD',
      ...getSecurityHeaders(),
    });
    res.end('Method Not Allowed');
    return;
  }

  try {
    const { status, filePath, urlPath } = await resolveFilePath(req.url || '/');

    if (status === 400 || status === 403 || status === 404 || !filePath) {
      res.writeHead(status, {
        'Content-Type': 'text/plain; charset=utf-8',
        ...getSecurityHeaders(),
      });
      res.end(status === 404 ? 'Not Found' : 'Bad Request');
      return;
    }

    const data = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': data.byteLength,
      'Cache-Control': getCacheControl(urlPath),
      ...getSecurityHeaders(),
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }
    res.end(data);
  } catch (err) {
    console.error('Server error:', err);
    res.writeHead(500, {
      'Content-Type': 'text/plain; charset=utf-8',
      ...getSecurityHeaders(),
    });
    res.end('Internal Server Error');
  }
});

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

server.listen(port, host, () => {
  console.log(`Server running at http://localhost:${port}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 5000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
