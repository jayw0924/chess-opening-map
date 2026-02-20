import { useEffect, useRef } from 'react';
import { useChessMapStore } from '../store/useChessMapStore';
import { MoveNode } from './MoveNode';
import type { NodeId } from '../types';

/**
 * Renders a Lichess-style move tree:
 * - Main line moves are inline with move numbers
 * - Variations are indented blocks with a left border
 */
export function MoveTree() {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll active move into view
  useEffect(() => {
    const active = containerRef.current?.querySelector('[data-active="true"]');
    if (active) {
      active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [currentNodeId]);

  const root = tree.nodes.get(tree.rootId);
  if (!root || root.children.length === 0) {
    return (
      <div className="text-gray-500 text-sm italic p-2">
        Play a move or import a PGN to get started.
      </div>
    );
  }

  return (
    <div ref={containerRef} className="text-sm leading-relaxed">
      <RenderLine startNodeId={root.children[0]} isFirst />
      {/* Render top-level alternatives to 1. e4 etc. */}
      {root.children.slice(1).map((childId) => (
        <div key={childId} className="ml-4 pl-2 border-l-2 border-[#0f3460] my-0.5">
          <RenderLine startNodeId={childId} isFirst />
        </div>
      ))}
    </div>
  );
}

interface RenderLineProps {
  startNodeId: NodeId;
  isFirst?: boolean; // Is this the first move in its context (needs move number for black)?
}

/**
 * Renders a line of moves starting from startNodeId, following the main continuation
 * (children[0]). At each node, if there are alternative children, they are rendered
 * as indented VariationBlocks.
 */
function RenderLine({ startNodeId, isFirst = false }: RenderLineProps) {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);

  const elements: React.ReactNode[] = [];
  let nodeId: NodeId | undefined = startNodeId;
  let first = true;

  while (nodeId) {
    const node = tree.nodes.get(nodeId);
    if (!node || !node.san) break;

    const parent = node.parentId ? tree.nodes.get(node.parentId) : null;
    const isWhiteMove = parent?.turn === 'w';
    const needsMoveNum = isWhiteMove || (first && isFirst);

    // Move number
    if (needsMoveNum) {
      if (isWhiteMove) {
        elements.push(
          <span key={`num-${node.id}`} className="text-gray-500 mr-0.5 select-none">
            {node.moveNumber}.
          </span>
        );
      } else {
        elements.push(
          <span key={`num-${node.id}`} className="text-gray-500 mr-0.5 select-none">
            {node.moveNumber}...
          </span>
        );
      }
    }

    // The move
    const isActive = node.id === currentNodeId;
    elements.push(
      <span key={node.id} data-active={isActive ? 'true' : undefined} className="mr-1">
        <MoveNode nodeId={node.id} />
      </span>
    );

    // Render variation branches (children[1..n]) as indented blocks
    if (node.children.length > 1) {
      for (let v = 1; v < node.children.length; v++) {
        elements.push(
          <span key={`var-${node.children[v]}`} className="block ml-4 pl-2 border-l-2 border-[#0f3460] my-0.5">
            <RenderLine startNodeId={node.children[v]} isFirst />
          </span>
        );
      }
      // After variation blocks, if white just played and we need to resume,
      // re-show the move number for context
      if (node.children.length > 0) {
        const nextNode = tree.nodes.get(node.children[0]);
        if (nextNode) {
          const nextParent = nextNode.parentId ? tree.nodes.get(nextNode.parentId) : null;
          const nextIsBlack = nextParent?.turn === 'b';
          if (nextIsBlack) {
            // After a variation, re-show the move number for black's continuation
            elements.push(
              <span key={`renum-${nextNode.id}`} className="text-gray-500 mr-0.5 select-none">
                {nextNode.moveNumber}...
              </span>
            );
          }
        }
      }
    }

    // Follow main line (children[0])
    nodeId = node.children.length > 0 ? node.children[0] : undefined;
    first = false;
  }

  return <span className="inline">{elements}</span>;
}
