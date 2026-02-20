import { parseGame } from '@mliebelt/pgn-parser';
import type { MoveTree } from '../types';
import { createEmptyTree, addMoveBySan, resetIdCounter } from './tree';

interface PgnMove {
  notation: { notation: string };
  variations: PgnMove[][];
  turn: 'w' | 'b';
  moveNumber: number;
}

/**
 * Parse a PGN string and build a MoveTree from it.
 * Handles nested variations: PGN `(...)` branches from the parent position.
 */
export function importPgn(pgn: string): MoveTree {
  resetIdCounter();
  const tree = createEmptyTree();

  const parsed = parseGame(pgn);
  if (!parsed.moves || parsed.moves.length === 0) {
    return tree;
  }

  walkMoves(tree, tree.rootId, parsed.moves as PgnMove[]);
  return tree;
}

function walkMoves(tree: MoveTree, parentId: string, moves: PgnMove[]): void {
  let currentParentId = parentId;

  for (const move of moves) {
    const san = move.notation.notation;
    const nodeId = addMoveBySan(tree, currentParentId, san);

    // Process variations — they branch from the PARENT, not current node
    if (move.variations && move.variations.length > 0) {
      for (const variation of move.variations) {
        walkMoves(tree, currentParentId, variation);
      }
    }

    currentParentId = nodeId;
  }
}
