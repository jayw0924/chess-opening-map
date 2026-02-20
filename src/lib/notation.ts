import { Chess } from 'chess.js';
import type { EvalPv } from '../types';

export function uciLineToSan(startFen: string, uciMoves: string): string[] {
  const chess = new Chess(startFen);
  const sans: string[] = [];
  for (const uci of uciMoves.split(' ')) {
    if (!uci) continue;
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci.length > 4 ? uci[4] : undefined;
    try {
      const result = chess.move({ from, to, promotion });
      if (result) sans.push(result.san);
      else break;
    } catch {
      break;
    }
  }
  return sans;
}

export function formatEvalScore(pv: EvalPv): string {
  if (pv.mate != null) {
    return pv.mate > 0 ? `M${pv.mate}` : `-M${Math.abs(pv.mate)}`;
  }
  if (pv.cp != null) {
    const score = pv.cp / 100;
    return score > 0 ? `+${score.toFixed(1)}` : score.toFixed(1);
  }
  return '0.0';
}

export function evalToWhitePercent(cp: number | undefined, mate: number | undefined): number {
  if (mate != null) {
    return mate > 0 ? 100 : 0;
  }
  if (cp == null) return 50;
  return 50 + 50 * (2 / (1 + Math.exp(-0.004 * cp)) - 1);
}

export function formatSanLineWithNumbers(startFen: string, sans: string[]): string {
  const chess = new Chess(startFen);
  const parts: string[] = [];
  for (let i = 0; i < sans.length; i++) {
    const turn = chess.turn();
    const fullMove = parseInt(chess.fen().split(' ')[5]) || 1;
    if (turn === 'w') {
      parts.push(`${fullMove}.${sans[i]}`);
    } else if (i === 0) {
      parts.push(`${fullMove}...${sans[i]}`);
    } else {
      parts.push(sans[i]);
    }
    try { chess.move(sans[i]); } catch { break; }
  }
  return parts.join(' ');
}
