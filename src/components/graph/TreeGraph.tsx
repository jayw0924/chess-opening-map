import { useMemo, useCallback } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useChessMapStore } from '../../store/useChessMapStore';
import { computeGraphLayout } from '../../lib/graph-layout';
import { GraphMoveNode } from './GraphMoveNode';
import type { NodeId } from '../../types';

const nodeTypes = { graphMoveNode: GraphMoveNode };

export function TreeGraph() {
  const tree = useChessMapStore((s) => s.tree);
  const currentNodeId = useChessMapStore((s) => s.currentNodeId);
  const collapsedNodes = useChessMapStore((s) => s.collapsedNodes);
  const graphDirection = useChessMapStore((s) => s.graphDirection);
  const evalCache = useChessMapStore((s) => s.evalCache);
  const explorerCache = useChessMapStore((s) => s.explorerCache);
  const jumpToNode = useChessMapStore((s) => s.jumpToNode);
  const toggleCollapse = useChessMapStore((s) => s.toggleCollapse);
  const setGraphDirection = useChessMapStore((s) => s.setGraphDirection);

  const { nodes, edges } = useMemo(
    () => computeGraphLayout(tree, currentNodeId, collapsedNodes, graphDirection, evalCache, explorerCache),
    [tree, currentNodeId, collapsedNodes, graphDirection, evalCache, explorerCache],
  );

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      jumpToNode(node.id as NodeId);
    },
    [jumpToNode],
  );

  const handleNodeDoubleClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      const treeNode = tree.nodes.get(node.id as NodeId);
      if (treeNode && treeNode.children.length > 0) {
        toggleCollapse(node.id as NodeId);
      }
    },
    [tree, toggleCollapse],
  );

  return (
    <ReactFlowProvider>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <div className="absolute top-2 right-2 z-10">
          <button
            onClick={() => setGraphDirection(graphDirection === 'TB' ? 'LR' : 'TB')}
            className="px-2 py-1 text-[10px] rounded bg-[#0f3460] hover:bg-[#1a4a7a] text-gray-300 transition-colors cursor-pointer"
            title="Toggle layout direction"
          >
            {graphDirection === 'TB' ? '\u2195 Top-Down' : '\u2194 Left-Right'}
          </button>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick}
          onNodeDoubleClick={handleNodeDoubleClick}
          colorMode="dark"
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.1}
          maxZoom={2}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
        >
          <Controls
            showInteractive={false}
            className="!bg-[#16213e] !border-[#0f3460] !shadow-lg [&_button]:!bg-[#16213e] [&_button]:!border-[#0f3460] [&_button]:!text-gray-300 [&_button:hover]:!bg-[#1a4a7a]"
          />
          <MiniMap
            className="!bg-[#1a1a2e] !border-[#0f3460]"
            nodeColor={(node) => {
              const d = node.data as { isActive?: boolean; isOnActivePath?: boolean };
              if (d?.isActive) return '#e2b714';
              if (d?.isOnActivePath) return '#4a6fa5';
              return '#0f3460';
            }}
            maskColor="rgba(0,0,0,0.5)"
          />
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#2a2a4a" />
        </ReactFlow>
      </div>
    </ReactFlowProvider>
  );
}
