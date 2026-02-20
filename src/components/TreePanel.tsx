import { MoveTree } from './MoveTree';
import { TreeGraph } from './graph/TreeGraph';
import { useChessMapStore } from '../store/useChessMapStore';

export function TreePanel() {
  const treePanelView = useChessMapStore((s) => s.treePanelView);
  const setTreePanelView = useChessMapStore((s) => s.setTreePanelView);

  return (
    <div className="bg-[#16213e] rounded-lg border border-[#0f3460] flex flex-col">
      <div className="flex border-b border-[#0f3460]">
        <button
          onClick={() => setTreePanelView('text')}
          className={`flex-1 px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
            treePanelView === 'text'
              ? 'text-white border-b-2 border-[#e2b714]'
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          Moves
        </button>
        <button
          onClick={() => setTreePanelView('graph')}
          className={`flex-1 px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
            treePanelView === 'graph'
              ? 'text-white border-b-2 border-[#e2b714]'
              : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          Graph
        </button>
      </div>
      {treePanelView === 'text' ? (
        <div className="flex-1 overflow-y-auto p-3 max-h-[500px]">
          <MoveTree />
        </div>
      ) : (
        <div style={{ height: 500, width: '100%' }}>
          <TreeGraph />
        </div>
      )}
    </div>
  );
}
