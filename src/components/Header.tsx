import { useState } from 'react';
import { useChessMapStore } from '../store/useChessMapStore';
import { ImportModal } from './ImportModal';
import { OpeningPicker } from './OpeningPicker';

export function Header() {
  const [showImport, setShowImport] = useState(false);
  const flipBoard = useChessMapStore((s) => s.flipBoard);
  const newGame = useChessMapStore((s) => s.newGame);

  return (
    <>
      <header className="flex items-center justify-between px-4 py-2 bg-[#16213e] border-b border-[#0f3460]">
        <h1 className="text-lg font-bold text-white tracking-wide">Chess Map</h1>
        <div className="flex gap-2">
          <OpeningPicker />
          <button
            onClick={() => setShowImport(true)}
            className="px-3 py-1.5 text-sm rounded bg-[#0f3460] hover:bg-[#1a4a7a] text-white transition-colors cursor-pointer"
          >
            Import PGN
          </button>
          <button
            onClick={flipBoard}
            className="px-3 py-1.5 text-sm rounded bg-[#0f3460] hover:bg-[#1a4a7a] text-white transition-colors cursor-pointer"
          >
            Flip Board
          </button>
          <button
            onClick={newGame}
            className="px-3 py-1.5 text-sm rounded bg-[#0f3460] hover:bg-[#1a4a7a] text-white transition-colors cursor-pointer"
          >
            New Game
          </button>
        </div>
      </header>
      {showImport && <ImportModal onClose={() => setShowImport(false)} />}
    </>
  );
}
