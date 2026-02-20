import { ChessBoard } from './ChessBoard';
import { NavigationBar } from './NavigationBar';
import { useChessMapStore } from '../store/useChessMapStore';

export function BoardPanel() {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const currentNode = tree.nodes.get(currentNodeId);

  const turnLabel = currentNode?.turn === 'b' ? 'Black' : 'White';

  return (
    <div className="flex flex-col items-center gap-2">
      <ChessBoard />
      <NavigationBar />
      <div className="text-sm text-gray-400">
        {currentNode?.san ? (
          <span>
            Last: <span className="text-white font-medium">{currentNode.moveNumber}.{currentNode.turn === 'w' ? '..' : ''} {currentNode.san}</span>
            {' \u2014 '}
          </span>
        ) : null}
        <span>{turnLabel} to move</span>
      </div>
    </div>
  );
}
