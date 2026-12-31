const PIECE_SVG_PATHS = {
  P: `
    <path d="M22.5 8.5c-2.6 0-4.7 2.1-4.7 4.7 0 1.05.35 2.02.94 2.8-1.95 1.25-3.24 3.45-3.24 5.95 0 2.15.96 4.08 2.48 5.38-3.45 1.2-7.48 5.15-7.48 11.62h24c0-6.47-4.03-10.42-7.48-11.62 1.52-1.3 2.48-3.23 2.48-5.38 0-2.5-1.29-4.7-3.24-5.95.59-.78.94-1.75.94-2.8 0-2.6-2.1-4.7-4.7-4.7z"/>
  `,
  N: `
    <path d="M35.5 39.5v-3.8c0-6.8-3.9-11.4-6.9-14.2-2.6-2.4-2.8-5.4-1.7-8.8 1.2-3.6 4.4-5.5 4.4-8 0-2.1-1.5-3.6-3.5-3.6-1.8 0-3.1 1-3.8 2.5L20.5 1.2c-1.8 1.2-3.3 3-3.3 5.4 0 2.1.8 3.8.8 5.5l-6.6 7.5c-1.7 1.9-2.2 3.9-1 5.6 1.2 1.7 3.6 1.7 5.5.4l2.7-2.1c1 2.9 1.5 6.8 1.5 12.2v3.5h15z"/>
    <circle cx="21.5" cy="13.8" r="1.6" fill="currentColor" stroke="none"/>
    <path d="M12.2 25.5c1.5-.8 3.1-1.2 4.8-1.4" fill="none"/>
  `,
  B: `
    <path d="M9 36c3.8-1.1 10.2.5 13.5-2.2 3.3 2.7 9.7 1.1 13.5 2.2 1.3.4 2.5 1.3 3 2.8H6c.5-1.5 1.7-2.4 3-2.8z"/>
    <path d="M15.5 31.5c2.2 2.4 11.8 2.4 14 0 .6-1.7-.2-3.4-1.7-4.8 4.4-2.6 5.6-11.4-5.3-16.4-10.9 5-9.7 13.8-5.3 16.4-1.5 1.4-2.3 3.1-1.7 4.8z"/>
    <circle cx="22.5" cy="7.5" r="2.6"/>
    <path d="M22.5 15.5v7M19 19h7" fill="none"/>
  `,
  R: `
    <path d="M9 39.5h27v-3.5H9v3.5z"/>
    <path d="M12 36v-4.5h21V36H12z"/>
    <path d="M11 14.5V8.5h4.5v2.5h4.5V8.5h5v2.5h4.5V8.5H34v6l-3 3.5H14l-3-3.5z"/>
    <path d="M31 18v13.5H14V18"/>
    <path d="M11 14.5h23"/>
  `,
  Q: `
    <circle cx="6.2" cy="12.5" r="2.5"/>
    <circle cx="14.2" cy="9.2" r="2.5"/>
    <circle cx="22.5" cy="8.0" r="2.6"/>
    <circle cx="30.8" cy="9.2" r="2.5"/>
    <circle cx="38.8" cy="12.5" r="2.5"/>
    <path d="M9 26.5c8.5-1.6 18.5-1.6 27 0l2.8-13-7.6 11.2-3.7-14.2-5 13.8-5-13.8-3.7 14.2L6.2 13.5 9 26.5z"/>
    <path d="M9 26.5c0 2.5 2 3.5 3 5.5 1 2 .5 3.5-.5 5.5h22c-1-2-1.5-3.5-.5-5.5 1-2 3-3 3-5.5-8.5-1.6-18.5-1.6-27 0z"/>
  `,
  K: `
    <path d="M22.5 11.8V5.5M19.2 8.5h6.6" fill="none"/>
    <path d="M22.5 25.5c2.8-3.5 4.5-7.5 3.2-11.2-.7-2-2.1-3-3.2-3s-2.5 1-3.2 3c-1.3 3.7.4 7.7 3.2 11.2z"/>
    <path d="M11.5 38.5c6 3.2 16 3.2 22 0v-7.5c6.5-2.5 8.5-9.5 5-14.5-3.5-5-11.5-3-14.2 3.5V27v-4c-3.2-6.5-11.2-8.5-14.7-3.5-3.5 5-1.5 12 4.9 14.5v7z"/>
  `,
};

const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

const I18N = {
  fa: {
    title: "Stockfish Localhost GUI",
    subtitle: "تحلیل دوطرفه با نشانگر کیفیت حرکت شبیه Chess.com و فلش درخواستی",
    engineReady: "Stockfish آماده است",
    evaluating: "در حال ارزیابی حرکت...",
    evalError: "خطا در ارزیابی حرکت",
    calculating: (side) => `در حال محاسبه بهترین حرکت (${side})...`,
    white: "سفید",
    black: "سیاه",
    newGame: "بازی جدید",
    undo: "بازگشت حرکت",
    flip: "چرخش تخته",
    showBest: "نمایش بهترین حرکت",
    hideBest: "مخفی کردن فلش",
    gameStatusTitle: "وضعیت بازی",
    depthLabel: "عمق جستجو (Depth)",
    bestMoveTitle: "بهترین حرکت پیشنهادی",
    pvHint: "برای دیدن فلش، «نمایش بهترین حرکت» را بزنید.",
    movesTitle: "تاریخچه حرکات و ارزیابی",
    turn: (side, check) => (check ? `نوبت: ${side} (کیش!)` : `نوبت: ${side}`),
    checkmate: (winner) => `مات! برنده: ${winner}`,
    stalemate: "پات (مساوی)",
  },
  en: {
    title: "Stockfish Localhost GUI",
    subtitle: "Two-sided analysis with Chess.com-style move badges and on-demand arrows",
    engineReady: "Stockfish Ready",
    evaluating: "Evaluating move...",
    evalError: "Move evaluation error",
    calculating: (side) => `Calculating best move (${side})...`,
    white: "White",
    black: "Black",
    newGame: "New Game",
    undo: "Undo Move",
    flip: "Flip Board",
    showBest: "Show Best Move",
    hideBest: "Hide Arrow",
    gameStatusTitle: "Game Status",
    depthLabel: "Search Depth",
    bestMoveTitle: "Best Move Suggestion",
    pvHint: "Click “Show Best Move” to draw the arrow.",
    movesTitle: "Move History & Review",
    turn: (side, check) => (check ? `Turn: ${side} (Check!)` : `Turn: ${side}`),
    checkmate: (winner) => `Checkmate! Winner: ${winner}`,
    stalemate: "Stalemate (Draw)",
  },
};

const MOVE_CLASSIFICATIONS = {
  brilliant: { label: { fa: "برلیانت", en: "Brilliant" }, symbol: "!!", color: "#1cb0f6" },
  great: { label: { fa: "عالی", en: "Great" }, symbol: "!", color: "#5b8ec9" },
  best: { label: { fa: "بهترین", en: "Best" }, symbol: "★", color: "#96bc4b" },
  excellent: { label: { fa: "فوق‌العاده", en: "Excellent" }, symbol: "👍", color: "#7fa650" },
  good: { label: { fa: "خوب", en: "Good" }, symbol: "✓", color: "#9db37e" },
  book: { label: { fa: "تئوری", en: "Book" }, symbol: "📖", color: "#b58863" },
  inaccuracy: { label: { fa: "بی‌دقتی", en: "Inaccuracy" }, symbol: "?!", color: "#f7c631" },
  mistake: { label: { fa: "اشتباه", en: "Mistake" }, symbol: "?", color: "#e58f2a" },
  blunder: { label: { fa: "بلاندر", en: "Blunder" }, symbol: "??", color: "#ca3431" },
  miss: { label: { fa: "از دست‌رفته", en: "Miss" }, symbol: "✕", color: "#e05347" },
};

const savedLang = localStorage.getItem("gui_lang");
let currentLang = savedLang === "en" || savedLang === "fa" ? savedLang : "en";

function createPieceSvg(code) {
  const color = code[0];
  const type = code[1];
  const fill = color === "w" ? "#ffffff" : "#3a3936";
  const stroke = color === "w" ? "#1d1c19" : "#121110";
  return `
    <svg class="piece-svg" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" color="${stroke}">
        ${PIECE_SVG_PATHS[type] || ""}
      </g>
    </svg>
  `;
}

// --- Chess Rules Engine ---
function createInitialState() {
  return {
    board: [
      ["bR", "bN", "bB", "bQ", "bK", "bB", "bN", "bR"],
      ["bP", "bP", "bP", "bP", "bP", "bP", "bP", "bP"],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      ["wP", "wP", "wP", "wP", "wP", "wP", "wP", "wP"],
      ["wR", "wN", "wB", "wQ", "wK", "wB", "wN", "wR"],
    ],
    turn: "w",
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassant: null,
    halfmove: 0,
    fullmove: 1,
  };
}

function cloneState(st) {
  return {
    board: st.board.map((row) => [...row]),
    turn: st.turn,
    castling: { ...st.castling },
    enPassant: st.enPassant ? { ...st.enPassant } : null,
    halfmove: st.halfmove,
    fullmove: st.fullmove,
  };
}

function inBounds(r, c) {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function findKing(board, color) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === color + "K") return { r, c };
    }
  }
  return null;
}

function isSquareAttacked(board, targetR, targetC, byColor) {
  const pawnDir = byColor === "w" ? -1 : 1;
  const pawnRow = targetR - pawnDir;
  if (inBounds(pawnRow, targetC - 1) && board[pawnRow][targetC - 1] === byColor + "P") return true;
  if (inBounds(pawnRow, targetC + 1) && board[pawnRow][targetC + 1] === byColor + "P") return true;

  const knightJumps = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ];
  for (const [dr, dc] of knightJumps) {
    const nr = targetR + dr;
    const nc = targetC + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + "N") return true;
  }

  const kingDirs = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0], [1, 1],
  ];
  for (const [dr, dc] of kingDirs) {
    const nr = targetR + dr;
    const nc = targetC + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + "K") return true;
  }

  const orthDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dr, dc] of orthDirs) {
    let nr = targetR + dr;
    let nc = targetC + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p[0] === byColor && (p[1] === "R" || p[1] === "Q")) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (const [dr, dc] of diagDirs) {
    let nr = targetR + dr;
    let nc = targetC + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p[0] === byColor && (p[1] === "B" || p[1] === "Q")) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  return false;
}

function isInCheck(state, color) {
  const king = findKing(state.board, color);
  if (!king) return false;
  const enemy = color === "w" ? "b" : "w";
  return isSquareAttacked(state.board, king.r, king.c, enemy);
}

function generatePseudoMoves(state, r, c) {
  const piece = state.board[r][c];
  if (!piece) return [];
  const color = piece[0];
  const type = piece[1];
  const enemy = color === "w" ? "b" : "w";
  const moves = [];

  if (type === "P") {
    const dir = color === "w" ? -1 : 1;
    const startRow = color === "w" ? 6 : 1;
    const promoRow = color === "w" ? 0 : 7;

    if (inBounds(r + dir, c) && !state.board[r + dir][c]) {
      if (r + dir === promoRow) {
        for (const pr of ["q", "r", "b", "n"]) moves.push({ fromR: r, fromC: c, toR: r + dir, toC: c, promo: pr });
      } else {
        moves.push({ fromR: r, fromC: c, toR: r + dir, toC: c });
      }
      if (r === startRow && !state.board[r + 2 * dir][c]) {
        moves.push({ fromR: r, fromC: c, toR: r + 2 * dir, toC: c, doublePush: true });
      }
    }

    for (const dc of [-1, 1]) {
      const nc = c + dc;
      const nr = r + dir;
      if (!inBounds(nr, nc)) continue;
      const target = state.board[nr][nc];
      if (target && target[0] === enemy) {
        if (nr === promoRow) {
          for (const pr of ["q", "r", "b", "n"]) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, promo: pr });
        } else {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
        }
      } else if (state.enPassant && state.enPassant.r === nr && state.enPassant.c === nc) {
        moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, enPassant: true });
      }
    }
  }

  if (type === "N") {
    const jumps = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ];
    for (const [dr, dc] of jumps) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const target = state.board[nr][nc];
      if (!target || target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
    }
  }

  const slide = (dirs) => {
    for (const [dr, dc] of dirs) {
      let nr = r + dr;
      let nc = c + dc;
      while (inBounds(nr, nc)) {
        const target = state.board[nr][nc];
        if (!target) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
        } else {
          if (target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  };

  if (type === "B") slide([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  if (type === "R") slide([[-1, 0], [1, 0], [0, -1], [0, 1]]);
  if (type === "Q") slide([[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]);

  if (type === "K") {
    const dirs = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1], [0, 1],
      [1, -1], [1, 0], [1, 1],
    ];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const target = state.board[nr][nc];
      if (!target || target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
    }

    const row = color === "w" ? 7 : 0;
    if (r === row && c === 4 && !isInCheck(state, color)) {
      if (
        state.castling[color + "K"] &&
        !state.board[row][5] &&
        !state.board[row][6] &&
        state.board[row][7] === color + "R" &&
        !isSquareAttacked(state.board, row, 5, enemy) &&
        !isSquareAttacked(state.board, row, 6, enemy)
      ) {
        moves.push({ fromR: row, fromC: 4, toR: row, toC: 6, castle: "K" });
      }
      if (
        state.castling[color + "Q"] &&
        !state.board[row][3] &&
        !state.board[row][2] &&
        !state.board[row][1] &&
        state.board[row][0] === color + "R" &&
        !isSquareAttacked(state.board, row, 3, enemy) &&
        !isSquareAttacked(state.board, row, 2, enemy)
      ) {
        moves.push({ fromR: row, fromC: 4, toR: row, toC: 2, castle: "Q" });
      }
    }
  }

  return moves;
}

function applyMoveToState(state, move) {
  const next = cloneState(state);
  const piece = next.board[move.fromR][move.fromC];
  const color = piece[0];
  const type = piece[1];

  next.board[move.fromR][move.fromC] = null;
  next.enPassant = null;

  if (move.enPassant) {
    const capRow = color === "w" ? move.toR + 1 : move.toR - 1;
    next.board[capRow][move.toC] = null;
  }

  if (move.castle) {
    const row = color === "w" ? 7 : 0;
    if (move.castle === "K") {
      next.board[row][5] = color + "R";
      next.board[row][7] = null;
    } else {
      next.board[row][3] = color + "R";
      next.board[row][0] = null;
    }
  }

  next.board[move.toR][move.toC] = move.promo ? color + move.promo.toUpperCase() : piece;

  if (move.doublePush) {
    next.enPassant = { r: (move.fromR + move.toR) / 2, c: move.fromC };
  }

  if (type === "K") {
    next.castling[color + "K"] = false;
    next.castling[color + "Q"] = false;
  }
  if (type === "R") {
    if (move.fromR === 7 && move.fromC === 0) next.castling.wQ = false;
    if (move.fromR === 7 && move.fromC === 7) next.castling.wK = false;
    if (move.fromR === 0 && move.fromC === 0) next.castling.bQ = false;
    if (move.fromR === 0 && move.fromC === 7) next.castling.bK = false;
  }
  if (move.toR === 7 && move.toC === 0) next.castling.wQ = false;
  if (move.toR === 7 && move.toC === 7) next.castling.wK = false;
  if (move.toR === 0 && move.toC === 0) next.castling.bQ = false;
  if (move.toR === 0 && move.toC === 7) next.castling.bK = false;

  if (color === "b") next.fullmove += 1;
  next.turn = color === "w" ? "b" : "w";
  return next;
}

function getLegalMovesForSquare(state, r, c) {
  const piece = state.board[r][c];
  if (!piece || piece[0] !== state.turn) return [];
  const pseudo = generatePseudoMoves(state, r, c);
  return pseudo.filter((mv) => !isInCheck(applyMoveToState(state, mv), state.turn));
}

function hasAnyLegalMove(state) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (state.board[r][c]?.[0] === state.turn && getLegalMovesForSquare(state, r, c).length > 0) {
        return true;
      }
    }
  }
  return false;
}

function toCoord(r, c) {
  return `${"abcdefgh"[c]}${8 - r}`;
}

function fromCoord(coord) {
  return { r: 8 - Number(coord[1]), c: "abcdefgh".indexOf(coord[0]) };
}

function moveToUci(mv) {
  return `${toCoord(mv.fromR, mv.fromC)}${toCoord(mv.toR, mv.toC)}${mv.promo || ""}`;
}

// --- Move Quality Classification Helpers ---
function canEnemyCaptureSquare(stateAfterMove, r, c, enemyColor) {
  for (let er = 0; er < 8; er++) {
    for (let ec = 0; ec < 8; ec++) {
      const p = stateAfterMove.board[er][ec];
      if (!p || p[0] !== enemyColor) continue;
      const legal = getLegalMovesForSquare(stateAfterMove, er, ec);
      if (legal.some((m) => m.toR === r && m.toC === c)) return true;
    }
  }
  return false;
}

function isGenuineSacrifice(stateBefore, stateAfter, move, moverColor) {
  const moverPiece = stateBefore.board[move.fromR][move.fromC];
  if (!moverPiece) return false;

  const moverType = moverPiece[1];
  if (moverType === "P" || moverType === "K") return false;

  const moverVal = PIECE_VALUES[moverType] || 0;
  const capturedBefore = stateBefore.board[move.toR][move.toC];
  const capturedVal = capturedBefore ? PIECE_VALUES[capturedBefore[1]] || 0 : 0;

  if (capturedVal > 0 && moverVal - capturedVal < 300) {
    return false;
  }

  const enemy = moverColor === "w" ? "b" : "w";
  const enemyCanTake = canEnemyCaptureSquare(stateAfter, move.toR, move.toC, enemy);
  if (!enemyCanTake) return false;

  const defendedByAlly = isSquareAttacked(stateAfter.board, move.toR, move.toC, moverColor);

  if (!defendedByAlly && moverVal >= 320) return true;
  if (moverVal - capturedVal >= 350) return true;
  return false;
}

function classifyMove(
  prevMoves,
  playedUci,
  prevBestUci,
  prevEvalCp,
  newEvalCp,
  moverColor,
  wasCapture,
  stateBefore,
  stateAfter,
  moveObj
) {
  const signedPrev = moverColor === "w" ? prevEvalCp : -prevEvalCp;
  const signedNew = moverColor === "w" ? newEvalCp : -newEvalCp;
  const loss = signedPrev - signedNew;
  const isBest = Boolean(prevBestUci && playedUci === prevBestUci);

  if (!isBest && signedPrev >= 250 && loss >= 120 && signedNew < signedPrev - 100) {
    return "miss";
  }

  if (loss >= 260) return "blunder";
  if (loss >= 140) return "mistake";
  if (loss >= 65) return "inaccuracy";

  if (prevMoves.length < 6 && !wasCapture && loss <= 25) {
    return "book";
  }

  const genuineSac = isGenuineSacrifice(stateBefore, stateAfter, moveObj, moverColor);
  if (genuineSac && signedNew >= 150 && loss <= 60) {
    return "brilliant";
  }

  if (isBest && loss <= 15 && signedPrev <= 150 && signedNew - signedPrev >= 120) {
    return "great";
  }

  if (isBest) return "best";
  if (loss <= 20) return "excellent";
  return "good";
}

// --- UI & Engine Bridge ---
let gameState = createInitialState();
let history = [];
let flipped = false;
let selectedSquare = null;
let legalMovesForSelected = [];
let lastMoveUci = null;
let lastMoveBadge = null;
let uciMoves = [];
let moveRecords = [];
let arrowVisible = false;
let currentBestMoveUci = null;
let isAnalyzing = false;
let analysisSeq = 0;

const boardEl = document.getElementById("board");
const arrowLayer = document.getElementById("arrowLayer");
const statusEl = document.getElementById("engineStatus");
const gameStateEl = document.getElementById("gameState");
const depthInput = document.getElementById("depthInput");
const depthValue = document.getElementById("depthValue");
const movesListEl = document.getElementById("movesList");
const bestMoveBox = document.getElementById("bestMoveBox");
const pvBox = document.getElementById("pvBox");
const evalWhiteEl = document.getElementById("evalWhite");
const evalScoreEl = document.getElementById("evalScore");
const langToggleBtn = document.getElementById("langToggleBtn");
const langModalEl = document.getElementById("langModal");

function openLangModal() {
  langModalEl.classList.remove("hidden");
}

function closeLangModal() {
  langModalEl.classList.add("hidden");
}

function applyLanguage(lang, { persist = true, closeModal = false } = {}) {
  currentLang = lang === "fa" ? "fa" : "en";
  if (persist) {
    localStorage.setItem("gui_lang", currentLang);
  }

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "fa" ? "rtl" : "ltr";

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  if (!isAnalyzing) {
    statusEl.textContent = dict.engineReady;
  }

  if (closeModal) {
    closeLangModal();
  }

  updateGameStatusText();
  renderMoves();
  renderBoard();
}

function clearArrow() {
  arrowLayer.innerHTML = "";
}

function drawBestMoveArrow(uci) {
  clearArrow();
  if (!arrowVisible || !uci || uci.length < 4 || uci === "(none)") return;

  const from = fromCoord(uci.slice(0, 2));
  const to = fromCoord(uci.slice(2, 4));
  if (!inBounds(from.r, from.c) || !inBounds(to.r, to.c)) return;

  const vr1 = flipped ? 7 - from.r : from.r;
  const vc1 = flipped ? 7 - from.c : from.c;
  const vr2 = flipped ? 7 - to.r : to.r;
  const vc2 = flipped ? 7 - to.c : to.c;

  const x1 = (vc1 + 0.5) * 100;
  const y1 = (vr1 + 0.5) * 100;
  const x2 = (vc2 + 0.5) * 100;
  const y2 = (vr2 + 0.5) * 100;

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const shorten = 26;
  const sx2 = x2 - Math.cos(angle) * shorten;
  const sy2 = y2 - Math.sin(angle) * shorten;

  const arrowColor =
    gameState.turn === "w" ? "rgba(22, 163, 74, 0.88)" : "rgba(14, 165, 233, 0.9)";

  arrowLayer.innerHTML = `
    <defs>
      <marker id="bestArrowHead" markerWidth="4.2" markerHeight="4.2" refX="2.3" refY="2.1" orient="auto">
        <polygon points="0 0, 4.2 2.1, 0 4.2" fill="${arrowColor}" />
      </marker>
    </defs>
    <line x1="${x1}" y1="${y1}" x2="${sx2}" y2="${sy2}"
          stroke="${arrowColor}" stroke-width="18" stroke-linecap="round"
          marker-end="url(#bestArrowHead)" />
  `;
}

function renderBoard() {
  boardEl.innerHTML = "";
  const inCheck = isInCheck(gameState, gameState.turn);
  const kingPos = inCheck ? findKing(gameState.board, gameState.turn) : null;

  for (let vr = 0; vr < 8; vr++) {
    for (let vc = 0; vc < 8; vc++) {
      const r = flipped ? 7 - vr : vr;
      const c = flipped ? 7 - vc : vc;
      const coord = toCoord(r, c);

      const sq = document.createElement("div");
      const isLight = (r + c) % 2 === 0;
      sq.className = `square ${isLight ? "light" : "dark"}`;

      if (vc === 0) {
        const rankSpan = document.createElement("span");
        rankSpan.className = "coord-rank";
        rankSpan.textContent = String(8 - r);
        sq.appendChild(rankSpan);
      }
      if (vr === 7) {
        const fileSpan = document.createElement("span");
        fileSpan.className = "coord-file";
        fileSpan.textContent = "abcdefgh"[c];
        sq.appendChild(fileSpan);
      }

      if (selectedSquare === coord) sq.classList.add("selected");
      if (lastMoveUci && (lastMoveUci.slice(0, 2) === coord || lastMoveUci.slice(2, 4) === coord)) {
        sq.classList.add("last-move");
      }
      if (kingPos && kingPos.r === r && kingPos.c === c) {
        sq.classList.add("check");
      }

      const legalMatch = legalMovesForSelected.find((m) => m.toR === r && m.toC === c);
      if (legalMatch) {
        sq.classList.add("legal");
        if (gameState.board[r][c] || legalMatch.enPassant) sq.classList.add("capture");
      }

      const piece = gameState.board[r][c];
      if (piece) {
        const temp = document.createElement("div");
        temp.innerHTML = createPieceSvg(piece);
        sq.appendChild(temp.firstElementChild);
      }

      if (lastMoveBadge && lastMoveBadge.coord === coord) {
        const info = MOVE_CLASSIFICATIONS[lastMoveBadge.type] || MOVE_CLASSIFICATIONS.good;
        const label = info.label[currentLang] || info.label.en;
        const badge = document.createElement("span");
        badge.className = "move-badge";
        badge.style.backgroundColor = info.color;
        badge.textContent = info.symbol;
        badge.title = label;
        sq.appendChild(badge);
      }

      sq.addEventListener("click", () => onSquareClick(r, c));
      boardEl.appendChild(sq);
    }
  }

  drawBestMoveArrow(currentBestMoveUci);
}

function updateGameStatusText() {
  const dict = I18N[currentLang];
  const sideLabel = gameState.turn === "w" ? dict.white : dict.black;
  const check = isInCheck(gameState, gameState.turn);
  const anyMove = hasAnyLegalMove(gameState);

  if (!anyMove) {
    const winner = gameState.turn === "w" ? dict.black : dict.white;
    gameStateEl.textContent = check ? dict.checkmate(winner) : dict.stalemate;
  } else {
    gameStateEl.textContent = dict.turn(sideLabel, check);
  }
}

function renderMoves() {
  movesListEl.innerHTML = "";
  moveRecords.forEach((rec, idx) => {
    const info = MOVE_CLASSIFICATIONS[rec.type] || MOVE_CLASSIFICATIONS.good;
    const label = info.label[currentLang] || info.label.en;
    const li = document.createElement("li");
    li.className = "move-row";
    li.value = idx + 1;
    li.innerHTML = `
      <span>${idx + 1}. ${rec.uci}</span>
      <span class="move-tag" style="background:${info.color}">${info.symbol} ${label}</span>
    `;
    movesListEl.appendChild(li);
  });
}

async function queryEngine(movesList, depth) {
  const res = await fetch("/api/move", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ moves: movesList, depth }),
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.error || res.statusText);
  }
  return data;
}

function updateEvalBar(cp, mate) {
  let pct = 50;
  let label = "0.0";
  if (mate !== null) {
    pct = mate > 0 ? 98 : 2;
    label = `M${mate}`;
  } else if (cp !== null) {
    const pawns = cp / 100;
    pct = Math.max(3, Math.min(97, 50 + 50 * (2 / (1 + Math.exp(-0.004 * cp)) - 1)));
    label = (pawns >= 0 ? "+" : "") + pawns.toFixed(1);
  }
  evalWhiteEl.style.height = `${pct}%`;
  evalScoreEl.textContent = label;
}

async function evaluateLastMove(
  prevMoves,
  playedUci,
  moverColor,
  wasCapture,
  destCoord,
  stateBefore,
  stateAfter,
  moveObj
) {
  const seq = ++analysisSeq;
  const depth = Math.max(10, Math.min(18, Number(depthInput.value)));
  statusEl.textContent = I18N[currentLang].evaluating;

  try {
    const [beforeData, afterData] = await Promise.all([
      queryEngine(prevMoves, depth),
      queryEngine([...prevMoves, playedUci], depth),
    ]);
    if (seq !== analysisSeq) return;

    const beforeCp =
      beforeData.mate !== null && beforeData.mate !== undefined
        ? (beforeData.mate > 0 ? 9999 : -9999) * (moverColor === "w" ? 1 : -1)
        : Number(beforeData.cp ?? 0) * (moverColor === "w" ? 1 : -1);

    const afterCp =
      afterData.mate !== null && afterData.mate !== undefined
        ? (afterData.mate > 0 ? 9999 : -9999) * (moverColor === "b" ? 1 : -1)
        : Number(afterData.cp ?? 0) * (moverColor === "b" ? 1 : -1);

    const moveType = classifyMove(
      prevMoves,
      playedUci,
      beforeData.bestmove,
      beforeCp,
      afterCp,
      moverColor,
      wasCapture,
      stateBefore,
      stateAfter,
      moveObj
    );

    if (moveRecords.length > 0) {
      moveRecords[moveRecords.length - 1].type = moveType;
    }
    lastMoveBadge = { coord: destCoord, type: moveType };

    if (afterData.mate !== null && afterData.mate !== undefined) {
      const signedMate = gameState.turn === "w" ? Number(afterData.mate) : -Number(afterData.mate);
      updateEvalBar(null, signedMate);
    } else if (afterData.cp !== null && afterData.cp !== undefined) {
      const signedCp = gameState.turn === "w" ? Number(afterData.cp) : -Number(afterData.cp);
      updateEvalBar(signedCp, null);
    }

    statusEl.textContent = I18N[currentLang].engineReady;
    renderMoves();
    renderBoard();
  } catch {
    if (seq === analysisSeq) {
      statusEl.textContent = I18N[currentLang].evalError;
    }
  }
}

function onSquareClick(r, c) {
  const coord = toCoord(r, c);
  const chosenMove = legalMovesForSelected.find((m) => m.toR === r && m.toC === c);

  if (chosenMove) {
    const prevMoves = [...uciMoves];
    const moverColor = gameState.turn;
    const wasCapture = Boolean(gameState.board[r][c] || chosenMove.enPassant);
    const uci = moveToUci(chosenMove);
    const stateBefore = cloneState(gameState);

    history.push({
      state: cloneState(gameState),
      lastMoveUci,
      lastMoveBadge: lastMoveBadge ? { ...lastMoveBadge } : null,
      uciMoves: [...uciMoves],
      moveRecords: moveRecords.map((x) => ({ ...x })),
      currentBestMoveUci,
    });

    gameState = applyMoveToState(gameState, chosenMove);
    const stateAfter = cloneState(gameState);

    lastMoveUci = uci;
    uciMoves.push(uci);
    moveRecords.push({ uci, type: "good" });
    lastMoveBadge = { coord, type: "good" };

    arrowVisible = false;
    currentBestMoveUci = null;
    bestMoveBox.textContent = "-";
    pvBox.textContent = I18N[currentLang].pvHint;

    selectedSquare = null;
    legalMovesForSelected = [];
    updateGameStatusText();
    renderMoves();
    renderBoard();

    evaluateLastMove(prevMoves, uci, moverColor, wasCapture, coord, stateBefore, stateAfter, chosenMove);
    return;
  }

  const piece = gameState.board[r][c];
  if (piece && piece[0] === gameState.turn) {
    selectedSquare = coord;
    legalMovesForSelected = getLegalMovesForSquare(gameState, r, c);
  } else {
    selectedSquare = null;
    legalMovesForSelected = [];
  }
  renderBoard();
}

async function showBestMoveOnDemand() {
  if (isAnalyzing) return;
  const seq = ++analysisSeq;
  isAnalyzing = true;
  arrowVisible = true;
  const dict = I18N[currentLang];
  const sideLabel = gameState.turn === "w" ? dict.white : dict.black;
  statusEl.textContent = dict.calculating(sideLabel);

  try {
    const data = await queryEngine(uciMoves, Number(depthInput.value));
    if (seq !== analysisSeq) return;

    currentBestMoveUci = data.bestmove || null;
    bestMoveBox.textContent = currentBestMoveUci || "-";

    if (data.info) {
      const pvMatch = data.info.match(/ pv (.+)$/);
      if (pvMatch) pvBox.textContent = pvMatch[1];
    }

    if (data.mate !== null && data.mate !== undefined) {
      const signedMate = gameState.turn === "w" ? Number(data.mate) : -Number(data.mate);
      updateEvalBar(null, signedMate);
    } else if (data.cp !== null && data.cp !== undefined) {
      const signedCp = gameState.turn === "w" ? Number(data.cp) : -Number(data.cp);
      updateEvalBar(signedCp, null);
    }

    statusEl.textContent = I18N[currentLang].engineReady;
    drawBestMoveArrow(currentBestMoveUci);
  } catch (err) {
    if (seq === analysisSeq) {
      statusEl.textContent = `Error: ${err.message}`;
    }
  } finally {
    if (seq === analysisSeq) isAnalyzing = false;
  }
}

depthInput.addEventListener("input", () => {
  depthValue.textContent = depthInput.value;
});

document.querySelectorAll("[data-select-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosen = btn.getAttribute("data-select-lang");
    applyLanguage(chosen, { persist: true, closeModal: true });
  });
});

langToggleBtn.addEventListener("click", openLangModal);

document.querySelectorAll('[data-lang-switch="true"]').forEach((card) => {
  card.addEventListener("click", () => {
    applyLanguage(currentLang === "fa" ? "en" : "fa", { persist: true, closeModal: false });
  });
});

document.getElementById("newGameBtn").addEventListener("click", () => {
  analysisSeq++;
  gameState = createInitialState();
  history = [];
  selectedSquare = null;
  legalMovesForSelected = [];
  lastMoveUci = null;
  lastMoveBadge = null;
  uciMoves = [];
  moveRecords = [];
  arrowVisible = false;
  currentBestMoveUci = null;
  bestMoveBox.textContent = "-";
  pvBox.textContent = I18N[currentLang].pvHint;
  updateEvalBar(0, null);
  clearArrow();
  updateGameStatusText();
  renderMoves();
  renderBoard();
});

document.getElementById("undoBtn").addEventListener("click", () => {
  const prev = history.pop();
  if (!prev) return;
  analysisSeq++;
  gameState = prev.state;
  lastMoveUci = prev.lastMoveUci;
  lastMoveBadge = prev.lastMoveBadge;
  uciMoves = prev.uciMoves;
  moveRecords = prev.moveRecords;
  currentBestMoveUci = prev.currentBestMoveUci;
  arrowVisible = false;
  selectedSquare = null;
  legalMovesForSelected = [];
  clearArrow();
  updateGameStatusText();
  renderMoves();
  renderBoard();
});

document.getElementById("flipBtn").addEventListener("click", () => {
  flipped = !flipped;
  renderBoard();
});

document.getElementById("showBestBtn").addEventListener("click", showBestMoveOnDemand);

document.getElementById("hideBestBtn").addEventListener("click", () => {
  arrowVisible = false;
  clearArrow();
});

applyLanguage(currentLang, { persist: false, closeModal: false });
openLangModal();
