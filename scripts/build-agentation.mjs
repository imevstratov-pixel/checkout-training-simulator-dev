import { build } from "esbuild";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const notices = await Promise.all(["agentation", "react", "react-dom", "scheduler"].map(async name => {
  const notice = await readFile(join(root, "node_modules", name, "LICENSE"), "utf8");
  return name + "\n" + notice.trim();
}));

await build({
  absWorkingDir: root,
  entryPoints: ["feedback/toolbar.jsx"],
  outfile: "static/agentation.js",
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "inline",
  banner: { js: "/*! Third-party notices\n" + notices.join("\n\n") + "\n*/" }
});
