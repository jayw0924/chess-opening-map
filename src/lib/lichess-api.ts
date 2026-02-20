import type { EvalData, ExplorerData } from '../types';

let lastRequestTime = 0;
let cooldownUntil = 0;
const MIN_INTERVAL = 100;

async function throttledFetch(url: string, signal?: AbortSignal): Promise<Response | null> {
  const now = Date.now();

  if (now < cooldownUntil) return null;

  const wait = Math.max(0, lastRequestTime + MIN_INTERVAL - now);
  if (wait > 0) {
    await new Promise((r) => setTimeout(r, wait));
  }

  lastRequestTime = Date.now();

  const res = await fetch(url, { signal });

  if (res.status === 429) {
    cooldownUntil = Date.now() + 60_000;
    return null;
  }

  return res;
}

export async function fetchCloudEval(fen: string, signal?: AbortSignal): Promise<EvalData | null> {
  try {
    const res = await throttledFetch(
      `https://lichess.org/api/cloud-eval?fen=${encodeURIComponent(fen)}&multiPv=3`,
      signal,
    );
    if (!res || res.status === 404) return null;
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return null;
    return null;
  }
}

export async function fetchExplorerStats(fen: string, signal?: AbortSignal): Promise<ExplorerData | null> {
  try {
    const res = await throttledFetch(
      `https://explorer.lichess.ovh/lichess?fen=${encodeURIComponent(fen)}&speeds=blitz,rapid,classical&ratings=2000,2200,2500`,
      signal,
    );
    if (!res || !res.ok) return null;
    return await res.json();
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return null;
    return null;
  }
}
