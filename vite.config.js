import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEMES_DIR = path.resolve(__dirname, 'public', 'memes');

function memeAssetNotFoundGuard() {
  const handleMissingMeme = (req, res, next) => {
    const reqPath = (req.url || '').split('?')[0];
    if (!reqPath.startsWith('/memes/')) {
      return next();
    }

    let relativeMemePath;
    try {
      relativeMemePath = decodeURIComponent(reqPath.slice('/memes/'.length));
    } catch {
      res.statusCode = 400;
      res.end('Invalid meme path');
      return;
    }
    const resolvedFile = path.resolve(MEMES_DIR, relativeMemePath);
    const isInsideMemesDir = resolvedFile.startsWith(MEMES_DIR + path.sep);

    if (
      !isInsideMemesDir ||
      !fs.existsSync(resolvedFile) ||
      !fs.statSync(resolvedFile).isFile()
    ) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Meme image not found in public/memes');
      return;
    }

    return next();
  };

  return {
    name: 'meme-asset-404-guard',
    configureServer(server) {
      server.middlewares.use(handleMissingMeme);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleMissingMeme);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), memeAssetNotFoundGuard()],
});
