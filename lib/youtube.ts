export function getYouTubeVideoId(link?: string) {
  if (!link || !URL.canParse(link)) return;

  const url = new URL(link);
  if (url.protocol !== "https:") return;

  let id: string | null | undefined;
  if (url.hostname === "youtu.be") {
    id = url.pathname.split("/")[1];
  } else if (["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com"].includes(url.hostname)) {
    id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1];
  }

  return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : undefined;
}
