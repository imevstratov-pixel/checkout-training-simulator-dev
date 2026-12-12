import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const result = await build({
  absWorkingDir: project,
  entryPoints: ["design-system/checkout-ui.tsx"],
  outfile: "static/fluid-ui.js",
  jsx: "automatic",
  bundle: true,
  minify: true,
  treeShaking: true,
  format: "iife",
  target: ["es2020"],
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "inline",
  metafile: true,
  write: false
});

// Use the bundler's dependency graph so that the published notices follow
// what was actually shipped, including transitive dependencies.
const output = Object.values(result.metafile.outputs)[0];
const packages = new Set(["tailwindcss"]);
for (const [file, info] of Object.entries(output.inputs)) {
  if (!file.startsWith("node_modules/") || !info.bytesInOutput) continue;
  const [first, second] = file.slice("node_modules/".length).split("/");
  packages.add(first.startsWith("@") ? first + "/" + second : first);
}
const byLicense = new Map();
for (const name of [...packages].sort()) {
  const dir = join(project, "node_modules", name);
  const filename = (await readdir(dir)).find(file => /^licen[cs]e(\.md|\.txt)?$/i.test(file));
  if (!filename) throw new Error("Missing third-party license for " + name);
  const notice = (await readFile(join(dir, filename), "utf8")).trim();
  const names = byLicense.get(notice) || [];
  names.push(name);
  byLicense.set(notice, names);
}
const fluidNotice = await readFile(join(project, "design-system/LICENSE-fluid.txt"), "utf8");
const notices = [
  "Fluid Functionalism — https://www.fluidfunctionalism.com\n" + fluidNotice.trim(),
  ...Array.from(byLicense, ([notice, names]) => names.join(", ") + "\n" + notice)
].join("\n\n");
const banner = "/*! Third-party notices\n" + notices.replaceAll("*/", "* /") + "\n*/\n";
await writeFile(join(project, "static/fluid-licenses.txt"), notices + "\n");
await writeFile(result.outputFiles[0].path, banner + result.outputFiles[0].text);
execFileSync(process.execPath, ["node_modules/@tailwindcss/cli/dist/index.mjs", "-i",
  "design-system/fluid.css", "-o", "static/fluid-ui.css", "--minify"], { cwd: project, stdio: "inherit" });
