import * as esbuild from "esbuild";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serve = process.argv.includes("--serve");
const watch = process.argv.includes("--watch") || serve;

const extensions = [".tsx", ".ts", ".jsx", ".js", ".css", ".json"];

// Resolves the repo-root "#ascii/..." import alias used across the source tree.
const asciiAliasPlugin = {
  name: "ascii-alias",
  setup(build) {
    build.onResolve({ filter: /^#ascii\// }, (args) => {
      const relative = "./" + args.path.replace(/^#ascii\//, "");
      return build.resolve(relative, {
        resolveDir: root,
        kind: args.kind,
      });
    });
  },
};

function copyStatic() {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
  fs.copyFileSync(path.join(root, "client", "index.html"), path.join(dist, "index.html"));
  fs.cpSync(path.join(root, "client", "public"), path.join(dist, "public"), { recursive: true });
  const cname = path.join(root, "CNAME");
  if (fs.existsSync(cname)) {
    fs.copyFileSync(cname, path.join(dist, "CNAME"));
  }
}

copyStatic();

const options = {
  absWorkingDir: root,
  entryPoints: [path.join(root, "client", "app.tsx")],
  outfile: path.join(dist, "bundle.js"),
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2020"],
  jsx: "transform",
  minify: !watch,
  sourcemap: true,
  define: {
    "process.env.NODE_ENV": watch ? '"development"' : '"production"',
  },
  loader: {
    ".png": "file",
    ".svg": "file",
    ".woff2": "file",
  },
  resolveExtensions: extensions,
  plugins: [asciiAliasPlugin],
  logLevel: "info",
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log("watching for changes...");

  if (serve) {
    const port = Number(process.env.PORT || 5173);
    const types = {
      ".html": "text/html; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".woff2": "font/woff2",
      ".map": "application/json",
    };
    http
      .createServer((req, res) => {
        const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
        let filePath = path.join(dist, urlPath === "/" ? "index.html" : urlPath);
        if (!filePath.startsWith(dist)) {
          res.writeHead(403).end();
          return;
        }
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          filePath = path.join(dist, "index.html");
        }
        res.writeHead(200, {
          "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
          "Cache-Control": "no-store",
        });
        fs.createReadStream(filePath).pipe(res);
      })
      .listen(port, () => console.log(`dev server: http://localhost:${port}`));
  }
} else {
  await esbuild.build(options);
  console.log("built dist/");
}
