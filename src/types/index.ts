export type NodeId = string;

export interface MoveDetail {
  from: string;
  to: string;
  san: string;
  piece: string;
}

export interface MoveNode {
  id: NodeId;
  fen: string;
  san: string | null;
  move: MoveDetail | null;
  moveNumber: number;
  turn: 'w' | 'b'; // whose turn AFTER this move
  parentId: NodeId | null;
  children: NodeId[];
}

export interface MoveTree {
  rootId: NodeId;
  nodes: Map<NodeId, MoveNode>;
}

export interface EvalPv {
  moves: string;
  cp?: number;
  mate?: number;
}

export interface EvalData {
  fen: string;
  knodes: number;
  depth: number;
  pvs: EvalPv[];
}

export interface ExplorerMove {
  uci: string;
  san: string;
  white: number;
  draws: number;
  black: number;
  averageRating: number;
}

export interface ExplorerData {
  white: number;
  draws: number;
  black: number;
  moves: ExplorerMove[];
  opening: { eco: string; name: string } | null;
}

export interface OpeningEntry {
  name: string;
  eco: string;
  category: string;
  pgn: string;
}

export interface GraphNodeData {
  [key: string]: unknown;
  nodeId: NodeId;
  san: string | null;
  moveNumber: number;
  turn: 'w' | 'b';
  isActive: boolean;
  isOnActivePath: boolean;
  childCount: number;
  evalCp?: number;
  explorerStats?: { total: number; whiteWinPct: number; drawPct: number; blackWinPct: number };
}
