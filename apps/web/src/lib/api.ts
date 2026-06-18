export const apiBaseUrl =
  ((import.meta.env.PUBLIC_API_BASE_URL as string | undefined)?.replace(/\/$/, "") || "");
