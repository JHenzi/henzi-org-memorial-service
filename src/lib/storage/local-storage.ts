import { createHash, randomUUID } from "crypto";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import archiver from "archiver";
import { createWriteStream } from "fs";
import { getEnv } from "@/lib/config";
import { absoluteUrl } from "@/lib/utils";
import type { AssetStorage, PublicationPackage } from "@/lib/storage/types";

function rootPath(...segments: string[]) {
  return path.join(getEnv().DATA_ROOT, ...segments);
}

async function ensureDir(dir: string) {
  await mkdir(dir, { recursive: true });
}

async function writeBytes(target: string, bytes: Buffer) {
  await ensureDir(path.dirname(target));
  await writeFile(target, bytes);
}

export class LocalAssetStorage implements AssetStorage {
  resolvePublicAssetUrl(relativePath: string) {
    return absoluteUrl(`/assets/${relativePath.replace(/^\/+/, "")}`);
  }

  async storeOriginalUpload(input: { filename: string; bytes: Buffer; mimeType: string }) {
    const relativePath = path.join("uploads", "originals", `${randomUUID()}-${input.filename}`);
    const fullPath = rootPath(relativePath);
    await writeBytes(fullPath, input.bytes);

    return {
      path: fullPath,
      url: this.resolvePublicAssetUrl(relativePath),
      sizeBytes: input.bytes.length
    };
  }

  async storeProcessedImage(input: { relativePath: string; bytes: Buffer }) {
    const relativePath = path.join("processed", input.relativePath);
    const fullPath = rootPath(relativePath);
    await writeBytes(fullPath, input.bytes);
    return { path: fullPath, url: this.resolvePublicAssetUrl(relativePath), sizeBytes: input.bytes.length };
  }

  async storeGeneratedOgImage(input: { relativePath: string; bytes: Buffer }) {
    const relativePath = path.join("generated", "og", input.relativePath);
    const fullPath = rootPath(relativePath);
    await writeBytes(fullPath, input.bytes);
    return { path: fullPath, url: this.resolvePublicAssetUrl(relativePath), sizeBytes: input.bytes.length };
  }

  async storeGeneratedQrImage(input: { relativePath: string; bytes: Buffer }) {
    const relativePath = path.join("generated", "qr", input.relativePath);
    const fullPath = rootPath(relativePath);
    await writeBytes(fullPath, input.bytes);
    return { path: fullPath, url: this.resolvePublicAssetUrl(relativePath), sizeBytes: input.bytes.length };
  }

  async exportPublicationPackage(input: {
    slug: string;
    targetSegment?: string;
    html: string;
    css: string;
    assets: Array<{ relativePath: string; bytes: Buffer }>;
  }): Promise<PublicationPackage> {
    const rootDir = rootPath("generated", input.targetSegment ?? "memorials", input.slug);
    const assetDir = path.join(rootDir, "assets");
    await ensureDir(assetDir);
    await writeFile(path.join(rootDir, "index.html"), input.html, "utf8");
    await writeFile(path.join(rootDir, "styles.css"), input.css, "utf8");

    for (const asset of input.assets) {
      await writeBytes(path.join(assetDir, asset.relativePath), asset.bytes);
    }

    return {
      rootDir,
      assetDir,
      htmlPath: path.join(rootDir, "index.html"),
      cssPath: path.join(rootDir, "styles.css")
    };
  }

  async storeExportArchive(input: { publicationId: string; slug: string; sourceDir: string }) {
    const exportDir = rootPath("exports");
    await ensureDir(exportDir);
    const archivePath = path.join(exportDir, `${input.slug}-${input.publicationId}.zip`);

    await new Promise<void>((resolve, reject) => {
      const output = createWriteStream(archivePath);
      const archive = archiver("zip", { zlib: { level: 9 } });

      output.on("close", () => resolve());
      output.on("error", reject);
      archive.on("error", reject);

      archive.pipe(output);
      archive.directory(input.sourceDir, false);
      archive.append(
        "This memorial export is a self-contained copy of the published page. You can archive it or host it elsewhere if needed.\n",
        { name: "README.txt" }
      );
      void archive.finalize();
    });

    const checksum = createHash("sha256").update(await readFile(archivePath)).digest("hex");
    return {
      archivePath,
      downloadUrl: absoluteUrl(`/exports/${path.basename(archivePath)}`),
      checksum
    };
  }

  async deleteOrArchiveAsset(relativePath: string) {
    const fullPath = rootPath(relativePath);
    await rm(fullPath, { force: true, recursive: true });
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __memorialStorage__: LocalAssetStorage | undefined;
}

export function getAssetStorage() {
  if (!global.__memorialStorage__) {
    global.__memorialStorage__ = new LocalAssetStorage();
  }

  return global.__memorialStorage__;
}
