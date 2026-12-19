// public/ 以下のファイルのパスに basePath を付ける。
// GitHub Pages で https://<user>.github.io/<repo>/ に置くと basePath が "/<repo>" になるが、
// next/image の文字列 src には自動で付かないため（next.config.ts 参照）。
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
