import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { GraphNodeData } from '../../types';

function GraphMoveNodeInner({ data }: NodeProps) {
  const d = data as unknown as GraphNodeData;
  const isRoot = d.san === null;

  let evalLabel = '';
  if (d.evalCp != null) {
    const score = d.evalCp / 100;
    evalLabel = score > 0 ? `+${score.toFixed(1)}` : score.toFixed(1);
  }

  const label = isRoot ? 'Start' : `${d.moveNumber}.${d.turn === 'w' ? '..' : ''} ${d.san}`;

  return (
    <>
      <Handle type="target" position={Position.Top} className="!bg-transparent !border-0 !w-0 !h-0" />
      <div
        className={`
          relative flex items-center justify-center rounded-md px-2 py-1
          text-xs font-medium select-none
          transition-colors duration-150
          ${d.isActive
            ? 'bg-[#16213e] border-2 border-[#e2b714] text-white shadow-[0_0_8px_rgba(226,183,20,0.3)]'
            : d.isOnActivePath
              ? 'bg-[#16213e] border border-[#4a6fa5] text-gray-200'
              : 'bg-[#16213e] border border-[#0f3460] text-gray-400'
          }
        `}
        style={{ width: 110, height: 48 }}
      >
        <div className="flex flex-col items-center gap-0.5">
          <span className={isRoot ? 'text-gray-500 text-[10px]' : ''}>{label}</span>
          {evalLabel && (
            <span className="text-[9px] text-gray-500">{evalLabel}</span>
          )}
        </div>
        {d.childCount > 0 && (
          <div className="absolute -bottom-1 -right-1 bg-[#e2b714] text-[#1a1a2e] text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
            +{d.childCount > 99 ? '99' : d.childCount}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-transparent !border-0 !w-0 !h-0" />
    </>
  );
}

export const GraphMoveNode = memo(GraphMoveNodeInner);
