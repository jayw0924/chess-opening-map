import { create } from 'zustand';
import type { MoveTree, NodeId, EvalData, ExplorerData } from '../types';
import { createEmptyTree, addMove, needsPromotion } from '../lib/tree';
import { importPgn } from '../lib/pgn-import';

interface PendingPromotion {
  from: string;
  to: string;
}

interface ChessMapState {
  tree: MoveTree;
  currentNodeId: NodeId;
  boardOrientation: 'white' | 'black';
  pendingPromotion: PendingPromotion | null;

  // Eval & explorer caches (in-memory, not persisted)
  evalCache: Map<string, EvalData>;
  setEval: (fen: string, data: EvalData) => void;
  explorerCache: Map<string, ExplorerData>;
  setExplorerData: (fen: string, data: ExplorerData) => void;

  // View preferences (persisted)
  treePanelView: 'text' | 'graph';
  setTreePanelView: (view: 'text' | 'graph') => void;
  collapsedNodes: Set<NodeId>;
  toggleCollapse: (nodeId: NodeId) => void;
  graphDirection: 'TB' | 'LR';
  setGraphDirection: (dir: 'TB' | 'LR') => void;

  // Actions
  makeMove: (from: string, to: string, promotion?: string) => boolean;
  promptPromotion: (from: string, to: string) => void;
  cancelPromotion: () => void;
  completePromotion: (piece: string) => void;
  goBack: () => void;
  goForward: () => void;
  goToStart: () => void;
  goToEnd: () => void;
  jumpToNode: (nodeId: NodeId) => void;
  flipBoard: () => void;
  importPgn: (pgn: string) => void;
  newGame: () => void;
}

const STORAGE_KEY = 'chess-map-state';
const PREFS_KEY = 'chess-map-prefs';

function saveToStorage(tree: MoveTree, currentNodeId: NodeId) {
  try {
    const serializable = {
      rootId: tree.rootId,
      nodes: Array.from(tree.nodes.entries()),
      currentNodeId,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
  } catch {
    // Silently fail if localStorage is full or unavailable
  }
}

function loadFromStorage(): { tree: MoveTree; currentNodeId: NodeId } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      tree: {
        rootId: parsed.rootId,
        nodes: new Map(parsed.nodes),
      },
      currentNodeId: parsed.currentNodeId,
    };
  } catch {
    return null;
  }
}

function savePrefs(prefs: { treePanelView: string; graphDirection: string }) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch { /* ignore */ }
}

function loadPrefs(): { treePanelView: 'text' | 'graph'; graphDirection: 'TB' | 'LR' } {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        treePanelView: p.treePanelView === 'graph' ? 'graph' : 'text',
        graphDirection: p.graphDirection === 'LR' ? 'LR' : 'TB',
      };
    }
  } catch { /* ignore */ }
  return { treePanelView: 'text', graphDirection: 'TB' };
}

function getInitialState(): { tree: MoveTree; currentNodeId: NodeId } {
  const saved = loadFromStorage();
  if (saved && saved.tree.nodes.size > 0) {
    return saved;
  }
  const tree = createEmptyTree();
  return { tree, currentNodeId: tree.rootId };
}

const initial = getInitialState();
const initialPrefs = loadPrefs();

export const useChessMapStore = create<ChessMapState>((set, get) => ({
  tree: initial.tree,
  currentNodeId: initial.currentNodeId,
  boardOrientation: 'white',
  pendingPromotion: null,

  evalCache: new Map(),
  setEval: (fen: string, data: EvalData) => {
    const cache = get().evalCache;
    cache.set(fen, data);
    set({ evalCache: new Map(cache) });
  },
  explorerCache: new Map(),
  setExplorerData: (fen: string, data: ExplorerData) => {
    const cache = get().explorerCache;
    cache.set(fen, data);
    set({ explorerCache: new Map(cache) });
  },

  treePanelView: initialPrefs.treePanelView,
  setTreePanelView: (view) => {
    set({ treePanelView: view });
    savePrefs({ treePanelView: view, graphDirection: get().graphDirection });
  },
  collapsedNodes: new Set(),
  toggleCollapse: (nodeId) => {
    const s = get().collapsedNodes;
    const next = new Set(s);
    if (next.has(nodeId)) next.delete(nodeId);
    else next.add(nodeId);
    set({ collapsedNodes: next });
  },
  graphDirection: initialPrefs.graphDirection,
  setGraphDirection: (dir) => {
    set({ graphDirection: dir });
    savePrefs({ treePanelView: get().treePanelView, graphDirection: dir });
  },

  makeMove: (from: string, to: string, promotion?: string) => {
    const { tree, currentNodeId } = get();

    // Check if promotion is needed
    const currentNode = tree.nodes.get(currentNodeId);
    if (!currentNode) return false;

    if (!promotion && needsPromotion(currentNode.fen, from, to)) {
      set({ pendingPromotion: { from, to } });
      return false;
    }

    try {
      const { nodeId } = addMove(tree, currentNodeId, from, to, promotion);
      set({ currentNodeId: nodeId, tree: { ...tree }, pendingPromotion: null });
      saveToStorage(tree, nodeId);
      return true;
    } catch {
      return false;
    }
  },

  promptPromotion: (from: string, to: string) => {
    set({ pendingPromotion: { from, to } });
  },

  cancelPromotion: () => {
    set({ pendingPromotion: null });
  },

  completePromotion: (piece: string) => {
    const { pendingPromotion } = get();
    if (!pendingPromotion) return;
    get().makeMove(pendingPromotion.from, pendingPromotion.to, piece);
  },

  goBack: () => {
    const { tree, currentNodeId } = get();
    const node = tree.nodes.get(currentNodeId);
    if (node?.parentId) {
      set({ currentNodeId: node.parentId });
      saveToStorage(tree, node.parentId);
    }
  },

  goForward: () => {
    const { tree, currentNodeId } = get();
    const node = tree.nodes.get(currentNodeId);
    if (node && node.children.length > 0) {
      const nextId = node.children[0]; // Follow main line
      set({ currentNodeId: nextId });
      saveToStorage(tree, nextId);
    }
  },

  goToStart: () => {
    const { tree } = get();
    set({ currentNodeId: tree.rootId });
    saveToStorage(tree, tree.rootId);
  },

  goToEnd: () => {
    const { tree, currentNodeId } = get();
    let current = tree.nodes.get(currentNodeId);
    while (current && current.children.length > 0) {
      current = tree.nodes.get(current.children[0]);
    }
    if (current) {
      set({ currentNodeId: current.id });
      saveToStorage(tree, current.id);
    }
  },

  jumpToNode: (nodeId: NodeId) => {
    const { tree } = get();
    if (tree.nodes.get(nodeId)) {
      set({ currentNodeId: nodeId });
      saveToStorage(tree, nodeId);
    }
  },

  flipBoard: () => {
    set((state) => ({
      boardOrientation: state.boardOrientation === 'white' ? 'black' : 'white',
    }));
  },

  importPgn: (pgn: string) => {
    try {
      const tree = importPgn(pgn);
      const currentNodeId = tree.rootId;
      set({ tree, currentNodeId, collapsedNodes: new Set() });
      saveToStorage(tree, currentNodeId);
    } catch (e) {
      throw e; // Let the UI handle the error
    }
  },

  newGame: () => {
    const tree = createEmptyTree();
    set({ tree, currentNodeId: tree.rootId, collapsedNodes: new Set() });
    saveToStorage(tree, tree.rootId);
  },
}));
