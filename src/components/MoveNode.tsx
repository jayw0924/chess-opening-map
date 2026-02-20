import { useChessMapStore } from '../store/useChessMapStore';
import type { NodeId } from '../types';

interface MoveNodeProps {
  nodeId: NodeId;
}

export function MoveNode({ nodeId }: MoveNodeProps) {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const jumpToNode = useChessMapStore((s) => s.jumpToNode);

  const node = tree.nodes.get(nodeId);
  if (!node || !node.san) return null;

  const isActive = nodeId === currentNodeId;

  return (
    <span
      onClick={() => jumpToNode(nodeId)}
      className={`
        inline cursor-pointer rounded px-0.5
        ${isActive
          ? 'bg-[#e2b714] text-[#1a1a2e] font-bold'
          : 'hover:bg-[#2a2a4a] text-gray-200'
        }
      `}
    >
      {node.san}
    </span>
  );
}
