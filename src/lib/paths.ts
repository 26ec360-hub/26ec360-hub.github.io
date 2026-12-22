export function withBasePath(assetPath: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!basePath) return assetPath;
  const normalizedBase = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;
  const normalizedAsset = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${normalizedBase}${normalizedAsset}`;
}
