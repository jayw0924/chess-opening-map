import { useState, useRef, useEffect } from 'react';
import { openings } from '../data/openings';
import { useChessMapStore } from '../store/useChessMapStore';

export function OpeningPicker() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const importPgn = useChessMapStore((s) => s.importPgn);
  const goToEnd = useChessMapStore((s) => s.goToEnd);
  const setTreePanelView = useChessMapStore((s) => s.setTreePanelView);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch('');
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const filtered = openings.filter((o) => {
    const q = search.toLowerCase();
    return o.name.toLowerCase().includes(q) || o.eco.toLowerCase().includes(q);
  });

  const grouped = new Map<string, typeof filtered>();
  for (const o of filtered) {
    const list = grouped.get(o.category) ?? [];
    list.push(o);
    grouped.set(o.category, list);
  }

  function handleSelect(pgn: string) {
    try {
      importPgn(pgn);
      goToEnd();
      setTreePanelView('graph');
    } catch { /* ignore parse errors */ }
    setOpen(false);
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => { if (open) setSearch(''); setOpen(!open); }}
        className="px-3 py-1.5 text-sm rounded bg-[#0f3460] hover:bg-[#1a4a7a] text-white transition-colors cursor-pointer"
      >
        Openings
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 w-72 bg-[#16213e] border border-[#0f3460] rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="p-2 border-b border-[#0f3460]">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search openings..."
              className="w-full px-2 py-1.5 text-sm rounded bg-[#1a1a2e] border border-[#0f3460] text-gray-200 placeholder-gray-500 focus:outline-none focus:border-[#e2b714]"
            />
          </div>
          <div className="max-h-80 overflow-y-auto">
            {grouped.size === 0 && (
              <div className="p-3 text-sm text-gray-500 text-center">No openings found</div>
            )}
            {Array.from(grouped.entries()).map(([category, entries]) => (
              <div key={category}>
                <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-gray-500 bg-[#0f3460]/30">
                  {category}
                </div>
                {entries.map((o) => (
                  <button
                    key={o.eco + o.name}
                    onClick={() => handleSelect(o.pgn)}
                    className="w-full text-left px-3 py-1.5 text-sm text-gray-200 hover:bg-[#1a1a2e] transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span className="text-[10px] text-gray-500 w-7">{o.eco}</span>
                    <span>{o.name}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
