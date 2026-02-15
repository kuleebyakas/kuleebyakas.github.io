export function getMediaUrl(media: { url: string }) {
  if (process.env.NODE_ENV === "development") {
    return process.env.BACKEND_URL + media.url;
  }

  return media.url;
}
