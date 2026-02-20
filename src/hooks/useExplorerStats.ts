import { useEffect, useRef, useState } from 'react';
import { useChessMapStore } from '../store/useChessMapStore';
import { fetchExplorerStats } from '../lib/lichess-api';
import type { ExplorerData } from '../types';

export function useExplorerStats() {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const explorerCache = useChessMapStore((s) => s.explorerCache);
  const setExplorerData = useChessMapStore((s) => s.setExplorerData);

  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const currentNode = tree.nodes.get(currentNodeId);
  const fen = currentNode?.fen ?? '';

  const cached = explorerCache.get(fen);
  const data: ExplorerData | null = cached ?? null;
  const isLoading = fetching && !cached;

  useEffect(() => {
    if (!fen || explorerCache.has(fen)) return;

    const timer = setTimeout(() => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setFetching(true);
      setError(null);

      fetchExplorerStats(fen, controller.signal).then((result) => {
        if (controller.signal.aborted) return;
        if (result) {
          setExplorerData(fen, result);
        }
        setFetching(false);
      }).catch(() => {
        if (!controller.signal.aborted) {
          setError('Failed to fetch explorer data');
          setFetching(false);
        }
      });
    }, 300);

    return () => {
      clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [fen]); // eslint-disable-line react-hooks/exhaustive-deps

  return { data, isLoading, error };
}
