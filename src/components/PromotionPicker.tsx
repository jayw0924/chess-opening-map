import { useChessMapStore } from '../store/useChessMapStore';

interface PromotionPickerProps {
  turn: 'w' | 'b';
}

const PIECES = [
  { piece: 'q', label: 'Queen' },
  { piece: 'r', label: 'Rook' },
  { piece: 'b', label: 'Bishop' },
  { piece: 'n', label: 'Knight' },
];

const PIECE_SYMBOLS: Record<string, Record<string, string>> = {
  w: { q: '\u2655', r: '\u2656', b: '\u2657', n: '\u2658' },
  b: { q: '\u265B', r: '\u265C', b: '\u265D', n: '\u265E' },
};

export function PromotionPicker({ turn }: PromotionPickerProps) {
  const completePromotion = useChessMapStore((s) => s.completePromotion);
  const cancelPromotion = useChessMapStore((s) => s.cancelPromotion);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10 rounded">
      <div className="bg-[#1a1a2e] border border-[#0f3460] rounded-lg p-4 shadow-xl">
        <p className="text-sm text-gray-300 mb-3 text-center">Promote to:</p>
        <div className="flex gap-2">
          {PIECES.map(({ piece, label }) => (
            <button
              key={piece}
              onClick={() => completePromotion(piece)}
              className="w-14 h-14 flex items-center justify-center text-3xl rounded bg-[#16213e] hover:bg-[#0f3460] transition-colors cursor-pointer"
              title={label}
            >
              {PIECE_SYMBOLS[turn][piece]}
            </button>
          ))}
        </div>
        <button
          onClick={cancelPromotion}
          className="mt-2 w-full text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
