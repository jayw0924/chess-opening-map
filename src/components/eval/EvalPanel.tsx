import { useCloudEval } from '../../hooks/useCloudEval';
import { useChessMapStore } from '../../store/useChessMapStore';
import { formatEvalScore, uciLineToSan, formatSanLineWithNumbers } from '../../lib/notation';

export function EvalPanel() {
  const { data, isLoading } = useCloudEval();
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const currentNode = tree.nodes.get(currentNodeId);
  const fen = currentNode?.fen ?? '';

  if (isLoading) {
    return (
      <div className="p-3">
        <div className="text-xs text-gray-500 mb-2">Engine Evaluation</div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-5 bg-[#1a1a2e] rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-3">
        <div className="text-xs text-gray-500 mb-1">Engine Evaluation</div>
        <div className="text-xs text-gray-600 italic">No cloud eval available</div>
      </div>
    );
  }

  return (
    <div className="p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-gray-500">Engine Evaluation</span>
        <span className="text-[10px] text-gray-600">depth {data.depth}</span>
      </div>
      <div className="space-y-1">
        {data.pvs.map((pv, i) => {
          const sans = uciLineToSan(fen, pv.moves);
          const lineStr = formatSanLineWithNumbers(fen, sans);
          const score = formatEvalScore(pv);
          const isPositive = (pv.cp != null && pv.cp >= 0) || (pv.mate != null && pv.mate > 0);
          return (
            <div key={i} className="flex gap-2 text-xs">
              <span
                className={`w-11 text-right font-mono font-bold flex-shrink-0 ${
                  isPositive ? 'text-white' : 'text-gray-400'
                }`}
              >
                {score}
              </span>
              <span className="text-gray-300 truncate">{lineStr || '...'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
