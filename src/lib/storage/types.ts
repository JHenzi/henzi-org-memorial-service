export type StoredAsset = {
  path: string;
  url: string;
  sizeBytes?: number;
};

export type PublicationPackage = {
  rootDir: string;
  htmlPath: string;
  assetDir: string;
  cssPath: string;
};

export interface AssetStorage {
  storeOriginalUpload(input: { filename: string; bytes: Buffer; mimeType: string }): Promise<StoredAsset>;
  storeProcessedImage(input: { relativePath: string; bytes: Buffer }): Promise<StoredAsset>;
  storeGeneratedOgImage(input: { relativePath: string; bytes: Buffer }): Promise<StoredAsset>;
  storeGeneratedQrImage(input: { relativePath: string; bytes: Buffer }): Promise<StoredAsset>;
  resolvePublicAssetUrl(relativePath: string): string;
  exportPublicationPackage(input: {
    slug: string;
    targetSegment?: string;
    html: string;
    css: string;
    assets: Array<{ relativePath: string; bytes: Buffer }>;
  }): Promise<PublicationPackage>;
  storeExportArchive(input: {
    publicationId: string;
    slug: string;
    sourceDir: string;
  }): Promise<{ archivePath: string; downloadUrl: string; checksum: string }>;
  deleteOrArchiveAsset(relativePath: string): Promise<void>;
}
