import { useState, useRef } from 'react';
import { useChessMapStore } from '../store/useChessMapStore';

interface ImportModalProps {
  onClose: () => void;
}

export function ImportModal({ onClose }: ImportModalProps) {
  const [pgn, setPgn] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importPgnAction = useChessMapStore((s) => s.importPgn);

  function handleImport() {
    if (!pgn.trim()) {
      setError('Please paste a PGN or upload a file.');
      return;
    }
    try {
      importPgnAction(pgn.trim());
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to parse PGN.');
    }
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setPgn(text);
      setError(null);
    };
    reader.readAsText(file);
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#1a1a2e] border border-[#0f3460] rounded-lg p-6 w-full max-w-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-white mb-4">Import PGN</h2>

        <textarea
          value={pgn}
          onChange={(e) => { setPgn(e.target.value); setError(null); }}
          placeholder="Paste PGN here..."
          className="w-full h-48 bg-[#16213e] border border-[#0f3460] rounded p-3 text-sm text-gray-200 font-mono resize-none focus:outline-none focus:border-[#e2b714]"
        />

        {error && (
          <p className="text-red-400 text-sm mt-2">{error}</p>
        )}

        <div className="flex items-center justify-between mt-4">
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pgn,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 text-sm rounded bg-[#0f3460] hover:bg-[#1a4a7a] text-white transition-colors cursor-pointer"
            >
              Upload File
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-sm rounded bg-gray-700 hover:bg-gray-600 text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              className="px-4 py-1.5 text-sm rounded bg-[#e2b714] hover:bg-[#c9a312] text-[#1a1a2e] font-semibold transition-colors cursor-pointer"
            >
              Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
