interface WinRateBarProps {
  white: number;
  draws: number;
  black: number;
}

export function WinRateBar({ white, draws, black }: WinRateBarProps) {
  const total = white + draws + black;
  if (total === 0) return null;

  const wPct = (white / total) * 100;
  const dPct = (draws / total) * 100;
  const bPct = (black / total) * 100;

  return (
    <div className="flex h-3 rounded-sm overflow-hidden w-full min-w-[80px]">
      {wPct > 0 && (
        <div
          className="bg-[#edeed1] flex items-center justify-center"
          style={{ width: `${wPct}%` }}
        >
          {wPct >= 15 && <span className="text-[8px] text-[#333] font-bold">{Math.round(wPct)}%</span>}
        </div>
      )}
      {dPct > 0 && (
        <div
          className="bg-[#888] flex items-center justify-center"
          style={{ width: `${dPct}%` }}
        >
          {dPct >= 15 && <span className="text-[8px] text-white font-bold">{Math.round(dPct)}%</span>}
        </div>
      )}
      {bPct > 0 && (
        <div
          className="bg-[#333] flex items-center justify-center"
          style={{ width: `${bPct}%` }}
        >
          {bPct >= 15 && <span className="text-[8px] text-[#edeed1] font-bold">{Math.round(bPct)}%</span>}
        </div>
      )}
    </div>
  );
}
