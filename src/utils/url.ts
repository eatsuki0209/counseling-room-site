export function withBase(path: string): string {
  const baseURL = import.meta.env.BASE_URL;
  const base = baseURL.endsWith("/") ? baseURL : `${baseURL}/`;
  const cleanPath = path.replace(/^\/+/, "");
  return `${base}${cleanPath}`;
}
