import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function getArg(flags, fallback) {
  for (let i = 2; i < process.argv.length; i++) {
    if (flags.includes(process.argv[i]) && process.argv[i + 1]) {
      return process.argv[i + 1];
    }
  }
  return fallback;
}

const port = Number(getArg(["-p", "--port"], process.env.PORT || "3000"));
const host = getArg(["-H", "--host"], process.env.HOST || "0.0.0.0");

if (!fs.existsSync(outDir)) {
  console.error("Static export directory ./out not found. Run `pnpm run build` first.");
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  let pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname.endsWith("/")) {
    pathname += "index.html";
  }

  const candidate = path.resolve(outDir, `.${pathname}`);
  if (candidate !== outDir && !candidate.startsWith(outDir + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  let targetFile = candidate;
  if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(targetFile, "index.html");
  }

  if (!fs.existsSync(targetFile) && !path.extname(targetFile)) {
    const htmlCandidate = `${targetFile}.html`;
    if (fs.existsSync(htmlCandidate)) {
      targetFile = htmlCandidate;
    }
  }

  if (!fs.existsSync(targetFile)) {
    const notFoundFile = path.join(outDir, "404.html");
    if (fs.existsSync(notFoundFile)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      fs.createReadStream(notFoundFile).pipe(res);
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  const ext = path.extname(targetFile).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  res.writeHead(200, {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
  });
  fs.createReadStream(targetFile).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Static portfolio server listening on http://${host}:${port}`);
});
