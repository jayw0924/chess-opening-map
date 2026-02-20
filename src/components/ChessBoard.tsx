import { Chessboard } from 'react-chessboard';
import { useChessMapStore } from '../store/useChessMapStore';
import { PromotionPicker } from './PromotionPicker';

export function ChessBoard() {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const boardOrientation = useChessMapStore((s) => s.boardOrientation);
  const makeMove = useChessMapStore((s) => s.makeMove);
  const pendingPromotion = useChessMapStore((s) => s.pendingPromotion);

  const currentNode = tree.nodes.get(currentNodeId);
  const fen = currentNode?.fen ?? 'start';

  return (
    <div className="relative w-[480px] h-[480px]">
      <Chessboard
        options={{
          position: fen,
          boardOrientation,
          boardStyle: { borderRadius: '4px' },
          darkSquareStyle: { backgroundColor: '#779952' },
          lightSquareStyle: { backgroundColor: '#edeed1' },
          onPieceDrop: ({ sourceSquare, targetSquare }) => {
            if (!targetSquare) return false;
            return makeMove(sourceSquare, targetSquare);
          },
        }}
      />
      {pendingPromotion && (
        <PromotionPicker turn={currentNode?.turn ?? 'w'} />
      )}
    </div>
  );
}
