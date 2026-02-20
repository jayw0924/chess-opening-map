import type { OpeningEntry } from '../types';

export const openings: OpeningEntry[] = [
  // King's Pawn Open Games
  {
    name: 'Italian Game',
    eco: 'C50',
    category: "King's Pawn Open",
    pgn: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 (4... d6 5. d4 exd4 6. cxd4 Bb6 7. Nc3 Nf6 8. O-O O-O) 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 d5 9. exd5 Nxd5',
  },
  {
    name: 'Ruy Lopez',
    eco: 'C60',
    category: "King's Pawn Open",
    pgn: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 (3... Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5) 4. Ba4 Nf6 5. O-O Be7 (5... b5 6. Bb3 Bc5 7. c3 d6 8. d4 Bb6) 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7',
  },
  {
    name: 'Scotch Game',
    eco: 'C45',
    category: "King's Pawn Open",
    pgn: '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 (4... Bc5 5. Be3 Qf6 6. c3 Nge7 7. Bc4 O-O) 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6',
  },
  {
    name: "King's Gambit",
    eco: 'C30',
    category: "King's Pawn Open",
    pgn: '1. e4 e5 2. f4 exf4 3. Nf3 g5 (3... d6 4. d4 g5 5. h4 g4 6. Ng1 Bh6) 4. h4 g4 5. Ne5 Nf6 6. d4 d6 7. Nd3 Nxe4',
  },
  {
    name: 'Petrov Defense',
    eco: 'C42',
    category: "King's Pawn Open",
    pgn: '1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4 d5 6. Bd3 Nc6 (6... Be7 7. O-O Nc6 8. Re1 Bg4) 7. O-O Be7 8. c4 Nb4 9. Be2 O-O',
  },
  // Sicilian
  {
    name: 'Sicilian Najdorf',
    eco: 'B90',
    category: 'Sicilian',
    pgn: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 (6. Be2 e5 7. Nb3 Be7 8. O-O O-O 9. Be3 Be6) (6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 Nbd7) e6 7. f4 Be7 8. Qf3 Qc7 9. O-O-O Nbd7',
  },
  {
    name: 'Sicilian Dragon',
    eco: 'B70',
    category: 'Sicilian',
    pgn: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 (6. Be2 Bg7 7. O-O O-O 8. Nb3 Nc6 9. Kh1 a5) Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8',
  },
  {
    name: 'Sicilian Alapin',
    eco: 'B22',
    category: 'Sicilian',
    pgn: '1. e4 c5 2. c3 d5 (2... Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 Nc6 6. cxd4 d6 7. Bc4 Nb6) 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 e6 6. Be2 cxd4 7. cxd4 Be7 8. O-O O-O',
  },
  // Semi-Open
  {
    name: 'French Defense',
    eco: 'C00',
    category: 'Semi-Open',
    pgn: '1. e4 e6 2. d4 d5 3. Nc3 (3. Nd2 c5 4. exd5 exd5 5. Ngf3 Nc6 6. Bb5 Bd6 7. O-O Nge7) Nf6 (3... Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4 Qc7) 4. Bg5 Be7 5. e5 Nfd7 6. Bxe7 Qxe7 7. f4 O-O 8. Nf3 c5',
  },
  {
    name: 'Caro-Kann Defense',
    eco: 'B10',
    category: 'Semi-Open',
    pgn: '1. e4 c6 2. d4 d5 3. Nc3 (3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3 Nc6 7. O-O Nge7) dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6',
  },
  {
    name: 'Pirc Defense',
    eco: 'B07',
    category: 'Semi-Open',
    pgn: '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 (4. Nf3 Bg7 5. Be2 O-O 6. O-O c6 7. a4 Nbd7 8. Be3 b6) Bg7 5. Nf3 O-O 6. Bd3 Na6 7. O-O c5 8. d5 Nc7',
  },
  {
    name: 'Scandinavian Defense',
    eco: 'B01',
    category: 'Semi-Open',
    pgn: '1. e4 d5 2. exd5 Qxd5 (2... Nf6 3. d4 Nxd5 4. Nf3 g6 5. Be2 Bg7 6. O-O O-O) 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Bd2 c6 8. Nd5 Qd8',
  },
  // Queen's Pawn
  {
    name: "Queen's Gambit Declined",
    eco: 'D30',
    category: "Queen's Pawn",
    pgn: '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 (4. cxd5 exd5 5. Bg5 c6 6. e3 Bf5 7. Qf3 Bg6 8. Bxf6 Qxf6 9. Qxf6 gxf6) Be7 5. e3 O-O 6. Nf3 Nbd7 7. Rc1 c6 8. Bd3 dxc4 9. Bxc4 Nd5',
  },
  {
    name: "Queen's Gambit Accepted",
    eco: 'D20',
    category: "Queen's Pawn",
    pgn: '1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 (3... a6 4. e4 b5 5. a4 Bb7 6. Nc3 e6 7. axb5 axb5) 4. e3 e6 5. Bxc4 c5 6. O-O a6 7. Qe2 b5 8. Bb3 Bb7',
  },
  {
    name: 'Slav Defense',
    eco: 'D10',
    category: "Queen's Pawn",
    pgn: '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 (4... e6 5. e3 Nbd7 6. Bd3 dxc4 7. Bxc4 b5 8. Bd3 Bb7) 5. a4 Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O 9. Qe2 Nbd7',
  },
  {
    name: "King's Indian Defense",
    eco: 'E60',
    category: "Queen's Pawn",
    pgn: '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 (6... Na6 7. O-O e5 8. Be3 Ng4 9. Bg5 Qe8) 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. f3 f5',
  },
  {
    name: 'Nimzo-Indian Defense',
    eco: 'E20',
    category: "Queen's Pawn",
    pgn: '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 (4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O dxc4 8. Bxc4 Nc6) O-O 5. a3 Bxc3+ 6. Qxc3 d5 7. Nf3 dxc4 8. Qxc4 b6',
  },
  {
    name: 'Grunfeld Defense',
    eco: 'D80',
    category: "Queen's Pawn",
    pgn: '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 (7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4) c5 8. Be3 Qa5 9. Qd2 O-O 10. Rc1 cxd4',
  },
  {
    name: 'Dutch Defense',
    eco: 'A80',
    category: "Queen's Pawn",
    pgn: '1. d4 f5 2. g3 (2. c4 Nf6 3. g3 e6 4. Bg2 Be7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8) Nf6 3. Bg2 e6 4. c4 Be7 5. Nc3 O-O 6. Nf3 d6 7. O-O Qe8 8. Re1 Qg6',
  },
  {
    name: 'Benoni Defense',
    eco: 'A60',
    category: "Queen's Pawn",
    pgn: '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 (6. Nf3 g6 7. e4 Bg7 8. Be2 O-O 9. O-O a6 10. a4 Bg4) g6 7. Nf3 Bg7 8. Be2 O-O 9. O-O Re8',
  },
  // Systems
  {
    name: 'Catalan Opening',
    eco: 'E00',
    category: 'Systems',
    pgn: '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O dxc4 (6... c6 7. Qc2 b6 8. Rd1 Bb7 9. Nc3 Nbd7) 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7',
  },
  {
    name: 'London System',
    eco: 'D02',
    category: 'Systems',
    pgn: '1. d4 d5 2. Bf4 Nf6 (2... c5 3. e3 Nc6 4. Nf3 Nf6 5. c3 e6 6. Nbd2 Bd6 7. Bg3 O-O) 3. e3 c5 4. c3 Nc6 5. Nd2 e6 6. Ngf3 Bd6 7. Bg3 O-O 8. Bd3 b6',
  },
  {
    name: 'Torre Attack',
    eco: 'A46',
    category: 'Systems',
    pgn: '1. d4 Nf6 2. Nf3 e6 3. Bg5 c5 4. e3 Be7 5. Nbd2 d5 6. c3 Nbd7 7. Bd3 b6 8. O-O Bb7',
  },
  // Flank
  {
    name: 'English Opening',
    eco: 'A20',
    category: 'Flank',
    pgn: '1. c4 e5 2. Nc3 Nf6 (2... Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. Nf3 Nf6 7. O-O O-O) 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O',
  },
  {
    name: 'Reti Opening',
    eco: 'A05',
    category: 'Flank',
    pgn: '1. Nf3 Nf6 2. g3 d5 (2... g6 3. Bg2 Bg7 4. O-O O-O 5. d3 d6 6. Nbd2 e5 7. e4 Nc6) 3. Bg2 c6 4. O-O Bg4 5. d3 Nbd7 6. Nbd2 e5 7. e4 dxe4 8. dxe4 Bc5',
  },
  {
    name: "Bird's Opening",
    eco: 'A02',
    category: 'Flank',
    pgn: '1. f4 d5 2. Nf3 Nf6 (2... c5 3. e3 Nc6 4. Bb5 Bd7 5. O-O Nf6 6. b3 e6) 3. e3 g6 4. Be2 Bg7 5. O-O O-O 6. d3 c5 7. Qe1 Nc6',
  },
];
