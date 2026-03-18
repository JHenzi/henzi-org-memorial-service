import path from "path";
import { mkdir, readFile, readdir, rm, writeFile } from "fs/promises";
import { execFile } from "child_process";
import { promisify } from "util";
import { getEnv } from "@/lib/config";

const execFileAsync = promisify(execFile);

export async function publishToGitHubPages(input: {
  slug: string;
  packageDir: string;
}) {
  const env = getEnv();

  if (!env.GITHUB_PAGES_REPO || !env.GITHUB_PAGES_BASE_URL) {
    return {
      publicUrl: "",
      artifactPath: "",
      commitSha: "",
      skipped: true
    };
  }

  const workingRoot = path.join(env.DATA_ROOT, "github-pages-worktree");
  const memorialDir = path.join(workingRoot, "memorials", input.slug);
  await mkdir(memorialDir, { recursive: true });

  try {
    await execFileAsync("git", ["-C", workingRoot, "rev-parse", "--is-inside-work-tree"]);
  } catch {
    await rm(workingRoot, { recursive: true, force: true });
    await execFileAsync("git", ["clone", "--branch", env.GITHUB_PAGES_BRANCH, env.GITHUB_PAGES_REPO, workingRoot]);
  }

  await execFileAsync("git", ["-C", workingRoot, "pull", "origin", env.GITHUB_PAGES_BRANCH]);
  await rm(memorialDir, { recursive: true, force: true });
  await mkdir(memorialDir, { recursive: true });
  await copyTree(input.packageDir, memorialDir);
  await writeFile(path.join(workingRoot, ".nojekyll"), "");
  await execFileAsync("git", ["-C", workingRoot, "add", "."]);
  await execFileAsync("git", ["-C", workingRoot, "commit", "-m", `Publish memorial ${input.slug}`]).catch(() => null);
  await execFileAsync("git", ["-C", workingRoot, "push", "origin", env.GITHUB_PAGES_BRANCH]);
  const { stdout } = await execFileAsync("git", ["-C", workingRoot, "rev-parse", "HEAD"]);

  return {
    publicUrl: `${env.GITHUB_PAGES_BASE_URL.replace(/\/$/, "")}/memorials/${input.slug}/`,
    artifactPath: memorialDir,
    commitSha: stdout.trim(),
    skipped: false
  };
}

export async function unpublishFromGitHubPages(slug: string) {
  const env = getEnv();

  if (!env.GITHUB_PAGES_REPO || !env.GITHUB_PAGES_BASE_URL) {
    return { skipped: true };
  }

  const workingRoot = path.join(env.DATA_ROOT, "github-pages-worktree");
  const memorialDir = path.join(workingRoot, "memorials", slug);

  try {
    await execFileAsync("git", ["-C", workingRoot, "rev-parse", "--is-inside-work-tree"]);
  } catch {
    return { skipped: true };
  }

  await execFileAsync("git", ["-C", workingRoot, "pull", "origin", env.GITHUB_PAGES_BRANCH]);
  await rm(memorialDir, { recursive: true, force: true });
  await execFileAsync("git", ["-C", workingRoot, "add", "."]);
  await execFileAsync("git", ["-C", workingRoot, "commit", "-m", `Unpublish memorial ${slug}`]).catch(() => null);
  await execFileAsync("git", ["-C", workingRoot, "push", "origin", env.GITHUB_PAGES_BRANCH]);

  return { skipped: false };
}

async function copyTree(from: string, to: string) {
  const entries = await readdir(from, { withFileTypes: true });
  await mkdir(to, { recursive: true });

  for (const entry of entries) {
    const fromPath = path.join(from, entry.name);
    const toPath = path.join(to, entry.name);

    if (entry.isDirectory()) {
      await copyTree(fromPath, toPath);
    } else {
      await writeFile(toPath, await readFile(fromPath));
    }
  }
}
