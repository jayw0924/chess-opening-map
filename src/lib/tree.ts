import { Chess } from 'chess.js';
import type { MoveNode, MoveTree, NodeId, MoveDetail } from '../types';

let nextId = 1;
export function generateId(): NodeId {
  return `node_${nextId++}`;
}

export function resetIdCounter(): void {
  nextId = 1;
}

const STARTING_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export function createEmptyTree(): MoveTree {
  const rootId = generateId();
  const root: MoveNode = {
    id: rootId,
    fen: STARTING_FEN,
    san: null,
    move: null,
    moveNumber: 0,
    turn: 'w',
    parentId: null,
    children: [],
  };
  const nodes = new Map<NodeId, MoveNode>();
  nodes.set(rootId, root);
  return { rootId, nodes };
}

/**
 * Add a move to the tree from a given parent node.
 * Returns the new node's id, or the existing child's id if the move already exists.
 */
export function addMove(
  tree: MoveTree,
  parentId: NodeId,
  from: string,
  to: string,
  promotion?: string
): { nodeId: NodeId; isNew: boolean } {
  const parent = tree.nodes.get(parentId);
  if (!parent) throw new Error(`Parent node ${parentId} not found`);

  // Validate the move with chess.js
  const chess = new Chess(parent.fen);
  const result = chess.move({ from, to, promotion });
  if (!result) throw new Error(`Invalid move: ${from}-${to}`);

  // Check if this move already exists as a child
  for (const childId of parent.children) {
    const child = tree.nodes.get(childId);
    if (child && child.san === result.san) {
      return { nodeId: childId, isNew: false };
    }
  }

  const actualMoveNumber = parseInt(parent.fen.split(' ')[5]) || 1;

  const newNode: MoveNode = {
    id: generateId(),
    fen: chess.fen(),
    san: result.san,
    move: {
      from: result.from,
      to: result.to,
      san: result.san,
      piece: result.piece,
    },
    moveNumber: actualMoveNumber,
    turn: chess.turn() as 'w' | 'b',
    parentId,
    children: [],
  };

  tree.nodes.set(newNode.id, newNode);
  parent.children.push(newNode.id);

  return { nodeId: newNode.id, isNew: true };
}

/**
 * Add a move by SAN notation (used during PGN import).
 */
export function addMoveBySan(
  tree: MoveTree,
  parentId: NodeId,
  san: string
): NodeId {
  const parent = tree.nodes.get(parentId);
  if (!parent) throw new Error(`Parent node ${parentId} not found`);

  // Check if this move already exists as a child
  for (const childId of parent.children) {
    const child = tree.nodes.get(childId);
    if (child && child.san === san) {
      return childId;
    }
  }

  const chess = new Chess(parent.fen);
  const result = chess.move(san);
  if (!result) throw new Error(`Invalid SAN move: ${san} from FEN: ${parent.fen}`);

  const fullMoveNumber = parseInt(parent.fen.split(' ')[5]) || 1;

  const newNode: MoveNode = {
    id: generateId(),
    fen: chess.fen(),
    san: result.san,
    move: {
      from: result.from,
      to: result.to,
      san: result.san,
      piece: result.piece,
    },
    moveNumber: fullMoveNumber,
    turn: chess.turn() as 'w' | 'b',
    parentId,
    children: [],
  };

  tree.nodes.set(newNode.id, newNode);
  parent.children.push(newNode.id);

  return newNode.id;
}

/**
 * Get the path from root to a given node (list of node ids).
 */
export function getPath(tree: MoveTree, nodeId: NodeId): NodeId[] {
  const path: NodeId[] = [];
  let current = nodeId;
  while (current) {
    path.unshift(current);
    const node = tree.nodes.get(current);
    if (!node || !node.parentId) break;
    current = node.parentId;
  }
  return path;
}

/**
 * Get the main line from a given node (following first children).
 */
export function getMainLine(tree: MoveTree, fromId: NodeId): NodeId[] {
  const line: NodeId[] = [fromId];
  let current = tree.nodes.get(fromId);
  while (current && current.children.length > 0) {
    const nextId = current.children[0];
    line.push(nextId);
    current = tree.nodes.get(nextId);
  }
  return line;
}

/**
 * Check if a move (from/to) is valid at the given node's position.
 */
export function validateMove(
  tree: MoveTree,
  nodeId: NodeId,
  from: string,
  to: string
): MoveDetail | null {
  const node = tree.nodes.get(nodeId);
  if (!node) return null;

  const chess = new Chess(node.fen);
  // Try without promotion first
  let result = chess.move({ from, to });
  if (!result) {
    // Try with queen promotion for pawns
    result = chess.move({ from, to, promotion: 'q' });
  }
  if (!result) return null;

  return {
    from: result.from,
    to: result.to,
    san: result.san,
    piece: result.piece,
  };
}

/**
 * Check if a pawn move requires promotion.
 */
export function needsPromotion(fen: string, from: string, to: string): boolean {
  const chess = new Chess(fen);
  const piece = chess.get(from as any);
  if (!piece || piece.type !== 'p') return false;

  const toRank = to[1];
  return (piece.color === 'w' && toRank === '8') || (piece.color === 'b' && toRank === '1');
}
