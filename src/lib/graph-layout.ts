import dagre from '@dagrejs/dagre';
import type { MoveTree, NodeId, EvalData, ExplorerData, GraphNodeData } from '../types';
import { getPath } from './tree';
import type { Node as FlowNode, Edge as FlowEdge } from '@xyflow/react';

const NODE_WIDTH = 110;
const NODE_HEIGHT = 48;

export function computeGraphLayout(
  tree: MoveTree,
  currentNodeId: NodeId,
  collapsedNodes: Set<NodeId>,
  direction: 'TB' | 'LR',
  evalCache: Map<string, EvalData>,
  explorerCache: Map<string, ExplorerData>,
): { nodes: FlowNode<GraphNodeData>[]; edges: FlowEdge[] } {
  const activePath = new Set(getPath(tree, currentNodeId));

  const g = new dagre.graphlib.Graph();
  g.setGraph({
    rankdir: direction,
    nodesep: 30,
    ranksep: 60,
  });
  g.setDefaultEdgeLabel(() => ({}));

  const flowNodes: FlowNode<GraphNodeData>[] = [];
  const flowEdges: FlowEdge[] = [];

  // BFS walk
  const queue: NodeId[] = [tree.rootId];
  const visited = new Set<NodeId>();

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    if (visited.has(nodeId)) continue;
    visited.add(nodeId);

    const node = tree.nodes.get(nodeId);
    if (!node) continue;

    const evalData = evalCache.get(node.fen);
    const explorerData = explorerCache.get(node.fen);
    const topCp = evalData?.pvs?.[0]?.cp;

    let explorerStats: GraphNodeData['explorerStats'];
    if (explorerData) {
      const total = explorerData.white + explorerData.draws + explorerData.black;
      if (total > 0) {
        explorerStats = {
          total,
          whiteWinPct: (explorerData.white / total) * 100,
          drawPct: (explorerData.draws / total) * 100,
          blackWinPct: (explorerData.black / total) * 100,
        };
      }
    }

    // Count hidden children if collapsed
    let childCount = 0;
    if (collapsedNodes.has(nodeId)) {
      const countDescendants = (id: NodeId): number => {
        const n = tree.nodes.get(id);
        if (!n) return 0;
        let count = n.children.length;
        for (const c of n.children) count += countDescendants(c);
        return count;
      };
      childCount = countDescendants(nodeId);
    }

    const data: GraphNodeData = {
      nodeId,
      san: node.san,
      moveNumber: node.moveNumber,
      turn: node.turn,
      isActive: nodeId === currentNodeId,
      isOnActivePath: activePath.has(nodeId),
      childCount,
      evalCp: topCp,
      explorerStats,
    };

    g.setNode(nodeId, { width: NODE_WIDTH, height: NODE_HEIGHT });
    flowNodes.push({
      id: nodeId,
      type: 'graphMoveNode',
      position: { x: 0, y: 0 }, // will be set by dagre
      data,
    });

    // Add edges and queue children (unless collapsed)
    if (!collapsedNodes.has(nodeId)) {
      for (let i = 0; i < node.children.length; i++) {
        const childId = node.children[i];
        g.setEdge(nodeId, childId);

        const isMainLine = i === 0;
        flowEdges.push({
          id: `${nodeId}->${childId}`,
          source: nodeId,
          target: childId,
          style: {
            stroke: isMainLine && activePath.has(nodeId) ? '#e2b714' : isMainLine ? '#4a6fa5' : '#2a3a5a',
            strokeWidth: isMainLine ? 2 : 1,
          },
        });

        queue.push(childId);
      }
    }
  }

  // Run dagre layout
  dagre.layout(g);

  // Apply computed positions
  for (const flowNode of flowNodes) {
    const pos = g.node(flowNode.id);
    if (pos) {
      flowNode.position = {
        x: pos.x - NODE_WIDTH / 2,
        y: pos.y - NODE_HEIGHT / 2,
      };
    }
  }

  return { nodes: flowNodes, edges: flowEdges };
}
