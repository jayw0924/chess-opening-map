import { useEffect, useRef, useState } from 'react';
import { useChessMapStore } from '../store/useChessMapStore';
import { fetchCloudEval } from '../lib/lichess-api';
import type { EvalData } from '../types';

export function useCloudEval() {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const evalCache = useChessMapStore((s) => s.evalCache);
  const setEval = useChessMapStore((s) => s.setEval);

  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const currentNode = tree.nodes.get(currentNodeId);
  const fen = currentNode?.fen ?? '';

  const cached = evalCache.get(fen);
  const data: EvalData | null = cached ?? null;
  const isLoading = fetching && !cached;

  useEffect(() => {
    if (!fen || evalCache.has(fen)) return;

    const timer = setTimeout(() => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setFetching(true);
      setError(null);

      fetchCloudEval(fen, controller.signal).then((result) => {
        if (controller.signal.aborted) return;
        if (result) {
          setEval(fen, result);
        }
        setFetching(false);
      }).catch(() => {
        if (!controller.signal.aborted) {
          setError('Failed to fetch eval');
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
