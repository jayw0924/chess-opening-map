import { useExplorerStats } from '../../hooks/useExplorerStats';
import { useChessMapStore } from '../../store/useChessMapStore';
import { WinRateBar } from './WinRateBar';

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

export function ExplorerPanel() {
  const { data, isLoading } = useExplorerStats();
  const makeMove = useChessMapStore((s) => s.makeMove);

  function handleMoveClick(uci: string) {
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci.length > 4 ? uci[4] : undefined;
    makeMove(from, to, promotion);
  }

  if (isLoading) {
    return (
      <div className="p-3">
        <div className="text-xs text-gray-500 mb-2">Explorer</div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-5 bg-[#1a1a2e] rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.moves.length === 0) {
    return (
      <div className="p-3">
        <div className="text-xs text-gray-500 mb-1">Explorer</div>
        <div className="text-xs text-gray-600 italic">No games found</div>
      </div>
    );
  }

  const totalGames = data.white + data.draws + data.black;

  return (
    <div className="p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-gray-500">Explorer</span>
        {data.opening && (
          <span className="text-[10px] text-gray-400 truncate ml-2">
            {data.opening.eco} {data.opening.name}
          </span>
        )}
      </div>
      {totalGames > 0 && (
        <div className="mb-2">
          <WinRateBar white={data.white} draws={data.draws} black={data.black} />
          <div className="text-[10px] text-gray-500 mt-0.5">{formatCount(totalGames)} games</div>
        </div>
      )}
      <div className="space-y-0.5 max-h-[200px] overflow-y-auto">
        {data.moves.map((m) => {
          const total = m.white + m.draws + m.black;
          return (
            <div
              key={m.uci}
              onClick={() => handleMoveClick(m.uci)}
              className="flex items-center gap-2 px-1.5 py-1 rounded cursor-pointer hover:bg-[#1a1a2e] transition-colors group"
            >
              <span className="text-xs font-medium text-[#e2b714] w-10 group-hover:text-white">
                {m.san}
              </span>
              <div className="flex-1">
                <WinRateBar white={m.white} draws={m.draws} black={m.black} />
              </div>
              <span className="text-[10px] text-gray-500 w-10 text-right">{formatCount(total)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
