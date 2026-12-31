/**
 * Excel Formula Evaluation Engine for In-Browser Spreadsheet Practice
 * Parses and evaluates Excel formulas with cell ranges, arithmetic, logical comparisons,
 * and standard Excel functions like SUM, AVERAGE, VLOOKUP, XLOOKUP, INDEX, MATCH, IF, SUMIF, etc.
 */

export type CellValue = string | number | boolean | null;

export interface SheetState {
  headers: string[]; // ['A', 'B', 'C', 'D', ...]
  rows: CellValue[][]; // 0-indexed rows
}

export interface EvaluationResult {
  value: CellValue;
  error?: string;
}

// Convert "A1" -> { row: 0, col: 0 }
export function parseCellReference(ref: string): { row: number; col: number } | null {
  const clean = ref.replace(/\$/g, '').trim().toUpperCase();
  const match = clean.match(/^([A-Z]+)([0-9]+)$/);
  if (!match) return null;

  const colLetters = match[1];
  const rowNumber = parseInt(match[2], 10) - 1; // 1-based to 0-based

  let col = 0;
  for (let i = 0; i < colLetters.length; i++) {
    col = col * 26 + (colLetters.charCodeAt(i) - 64);
  }
  col -= 1; // 1-based to 0-based

  return { row: rowNumber, col };
}

// Convert "A1:B5" -> array of coordinates
export function parseRange(rangeStr: string): { row: number; col: number }[] {
  const parts = rangeStr.split(':');
  if (parts.length === 1) {
    const single = parseCellReference(parts[0]);
    return single ? [single] : [];
  }
  const start = parseCellReference(parts[0]);
  const end = parseCellReference(parts[1]);
  if (!start || !end) return [];

  const minRow = Math.min(start.row, end.row);
  const maxRow = Math.max(start.row, end.row);
  const minCol = Math.min(start.col, end.col);
  const maxCol = Math.max(start.col, end.col);

  const cells: { row: number; col: number }[] = [];
  for (let r = minRow; r <= maxRow; r++) {
    for (let c = minCol; c <= maxCol; c++) {
      cells.push({ row: r, col: c });
    }
  }
  return cells;
}

export function getCellValue(sheet: SheetState, row: number, col: number): CellValue {
  if (row < 0 || row >= sheet.rows.length) return null;
  const r = sheet.rows[row];
  if (!r || col < 0 || col >= r.length) return null;
  return r[col];
}

/**
 * Safe client-side Excel Formula Parser
 */
export function evaluateFormula(formula: string, sheet: SheetState): EvaluationResult {
  const raw = formula.trim();
  if (!raw.startsWith('=')) {
    // If not formula, return literal
    const num = Number(raw);
    if (!isNaN(num) && raw !== '') return { value: num };
    if (raw.toUpperCase() === 'TRUE') return { value: true };
    if (raw.toUpperCase() === 'FALSE') return { value: false };
    return { value: raw };
  }

  const expr = raw.substring(1).trim();

  try {
    const val = evalExpr(expr, sheet);
    return { value: val };
  } catch (err: any) {
    return { value: '#VALUE!', error: err.message || 'Formula error' };
  }
}

/**
 * Expression recursive parser for functions, ranges, and basic operators
 */
function evalExpr(expr: string, sheet: SheetState): CellValue {
  let s = expr.trim();
  if (!s) return null;

  // Check if string literal "..."
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return s.slice(1, -1);
  }

  // Check top-level binary operators: +, -, *, /, &, =, >, <, >=, <=, <>
  // We scan outside of parentheses and quotes
  const binOp = findTopLevelOp(s);
  if (binOp) {
    const leftVal = evalExpr(binOp.left, sheet);
    const rightVal = evalExpr(binOp.right, sheet);

    switch (binOp.op) {
      case '+':
        return Number(leftVal || 0) + Number(rightVal || 0);
      case '-':
        return Number(leftVal || 0) - Number(rightVal || 0);
      case '*':
        return Number(leftVal || 0) * Number(rightVal || 0);
      case '/': {
        const den = Number(rightVal);
        if (den === 0) throw new Error('#DIV/0!');
        return Number(leftVal || 0) / den;
      }
      case '^':
        return Math.pow(Number(leftVal || 0), Number(rightVal || 0));
      case '&':
        return String(leftVal ?? '') + String(rightVal ?? '');
      case '=':
        return String(leftVal).toLowerCase() === String(rightVal).toLowerCase();
      case '<>':
        return String(leftVal).toLowerCase() !== String(rightVal).toLowerCase();
      case '>':
        return Number(leftVal) > Number(rightVal);
      case '<':
        return Number(leftVal) < Number(rightVal);
      case '>=':
        return Number(leftVal) >= Number(rightVal);
      case '<=':
        return Number(leftVal) <= Number(rightVal);
    }
  }

  // Check if starts with a Function Name like SUM( ... )
  const fnMatch = s.match(/^([A-Z0-9_]+)\s*\((.*)\)$/i);
  if (fnMatch) {
    const fnName = fnMatch[1].toUpperCase();
    const argsStr = fnMatch[2];
    const args = splitArguments(argsStr);
    return executeFunction(fnName, args, sheet);
  }

  // Parentheses grouping (expr)
  if (s.startsWith('(') && s.endsWith(')')) {
    return evalExpr(s.slice(1, -1), sheet);
  }

  // Cell reference like A1 or $A$1
  const cellRef = parseCellReference(s);
  if (cellRef) {
    return getCellValue(sheet, cellRef.row, cellRef.col);
  }

  // Number literal
  if (!isNaN(Number(s))) {
    return Number(s);
  }

  if (s.toUpperCase() === 'TRUE') return true;
  if (s.toUpperCase() === 'FALSE') return false;

  return s;
}

function findTopLevelOp(s: string): { left: string; op: string; right: string } | null {
  const ops = [
    ['>=', '<=', '<>', '=', '>', '<'],
    ['&'],
    ['+', '-'],
    ['*', '/'],
    ['^'],
  ];

  for (const group of ops) {
    let depth = 0;
    let inQuotes = false;

    // Scan from right to left for left-associativity
    for (let i = s.length - 1; i >= 0; i--) {
      const char = s[i];
      if (char === '"' && s[i - 1] !== '\\') inQuotes = !inQuotes;
      if (!inQuotes) {
        if (char === ')') depth++;
        else if (char === '(') depth--;
        else if (depth === 0) {
          for (const op of group) {
            if (s.substring(i - op.length + 1, i + 1) === op) {
              // Ensure '-' or '+' isn't unary (e.g. at the beginning or right after an operator)
              const prev = s.substring(0, i - op.length + 1).trim();
              if (prev.length === 0) continue; // unary
              const lastChar = prev[prev.length - 1];
              if (['+', '-', '*', '/', '(', '&', '=', '<', '>'].includes(lastChar)) continue;

              const left = s.substring(0, i - op.length + 1);
              const right = s.substring(i + 1);
              return { left, op, right };
            }
          }
        }
      }
    }
  }
  return null;
}

function splitArguments(argsStr: string): string[] {
  const args: string[] = [];
  let current = '';
  let depth = 0;
  let inQuotes = false;

  for (let i = 0; i < argsStr.length; i++) {
    const char = argsStr[i];
    if (char === '"') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (char === '(') depth++;
      else if (char === ')') depth--;
      else if (char === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += char;
  }
  if (current.trim().length > 0) {
    args.push(current.trim());
  }
  return args;
}

function resolveRangeValues(arg: string, sheet: SheetState): CellValue[] {
  if (arg.includes(':')) {
    const cells = parseRange(arg);
    return cells.map((c) => getCellValue(sheet, c.row, c.col));
  }
  const ref = parseCellReference(arg);
  if (ref) {
    return [getCellValue(sheet, ref.row, ref.col)];
  }
  return [evalExpr(arg, sheet)];
}

function executeFunction(name: string, rawArgs: string[], sheet: SheetState): CellValue {
  switch (name) {
    case 'SUM': {
      let sum = 0;
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          const n = Number(v);
          if (!isNaN(n) && v !== null && v !== '') sum += n;
        }
      }
      return sum;
    }

    case 'AVERAGE': {
      let sum = 0;
      let count = 0;
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          const n = Number(v);
          if (!isNaN(n) && v !== null && v !== '' && typeof v === 'number') {
            sum += n;
            count++;
          }
        }
      }
      return count > 0 ? sum / count : '#DIV/0!';
    }

    case 'COUNT': {
      let count = 0;
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          if (typeof v === 'number' && !isNaN(v)) count++;
        }
      }
      return count;
    }

    case 'COUNTA': {
      let count = 0;
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          if (v !== null && v !== '') count++;
        }
      }
      return count;
    }

    case 'MIN': {
      let min = Infinity;
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          const n = Number(v);
          if (!isNaN(n) && v !== null && v !== '' && typeof v === 'number') {
            if (n < min) min = n;
          }
        }
      }
      return min === Infinity ? 0 : min;
    }

    case 'MAX': {
      let max = -Infinity;
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          const n = Number(v);
          if (!isNaN(n) && v !== null && v !== '' && typeof v === 'number') {
            if (n > max) max = n;
          }
        }
      }
      return max === -Infinity ? 0 : max;
    }

    case 'ROUND': {
      const num = Number(evalExpr(rawArgs[0], sheet));
      const decimals = Number(evalExpr(rawArgs[1] || '0', sheet));
      const factor = Math.pow(10, decimals);
      return Math.round(num * factor) / factor;
    }

    case 'IF': {
      const condition = evalExpr(rawArgs[0], sheet);
      const isTrue = condition === true || (typeof condition === 'number' && condition !== 0);
      if (isTrue) {
        return rawArgs[1] !== undefined ? evalExpr(rawArgs[1], sheet) : true;
      } else {
        return rawArgs[2] !== undefined ? evalExpr(rawArgs[2], sheet) : false;
      }
    }

    case 'IFERROR': {
      try {
        const primary = evalExpr(rawArgs[0], sheet);
        if (primary === '#VALUE!' || primary === '#N/A' || primary === '#DIV/0!') {
          return evalExpr(rawArgs[1], sheet);
        }
        return primary;
      } catch {
        return evalExpr(rawArgs[1], sheet);
      }
    }

    case 'AND': {
      for (const a of rawArgs) {
        const res = evalExpr(a, sheet);
        if (!res) return false;
      }
      return true;
    }

    case 'OR': {
      for (const a of rawArgs) {
        const res = evalExpr(a, sheet);
        if (res) return true;
      }
      return false;
    }

    case 'COUNTIF': {
      const rangeCells = parseRange(rawArgs[0]);
      const targetCriteria = evalExpr(rawArgs[1], sheet);
      let count = 0;
      for (const c of rangeCells) {
        const val = getCellValue(sheet, c.row, c.col);
        if (matchCriteria(val, targetCriteria)) count++;
      }
      return count;
    }

    case 'SUMIF': {
      const rangeCells = parseRange(rawArgs[0]);
      const criteria = evalExpr(rawArgs[1], sheet);
      const sumRangeStr = rawArgs[2] || rawArgs[0];
      const sumCells = parseRange(sumRangeStr);

      let sum = 0;
      for (let i = 0; i < rangeCells.length; i++) {
        const checkVal = getCellValue(sheet, rangeCells[i].row, rangeCells[i].col);
        if (matchCriteria(checkVal, criteria)) {
          const sumVal = i < sumCells.length ? getCellValue(sheet, sumCells[i].row, sumCells[i].col) : 0;
          sum += Number(sumVal || 0);
        }
      }
      return sum;
    }

    case 'VLOOKUP': {
      const lookupVal = evalExpr(rawArgs[0], sheet);
      const tableRange = parseRange(rawArgs[1]);
      const colIdx = Number(evalExpr(rawArgs[2], sheet)) - 1; // 1-based to 0-based
      // const approx = rawArgs[3] ? Boolean(evalExpr(rawArgs[3], sheet)) : true;

      if (!tableRange.length) return '#N/A';

      // Group table cells into rows
      const minRow = Math.min(...tableRange.map((c) => c.row));
      const maxRow = Math.max(...tableRange.map((c) => c.row));
      const minCol = Math.min(...tableRange.map((c) => c.col));

      for (let r = minRow; r <= maxRow; r++) {
        const firstColVal = getCellValue(sheet, r, minCol);
        if (String(firstColVal).trim().toLowerCase() === String(lookupVal).trim().toLowerCase()) {
          return getCellValue(sheet, r, minCol + colIdx);
        }
      }
      return '#N/A';
    }

    case 'XLOOKUP': {
      const lookupVal = evalExpr(rawArgs[0], sheet);
      const lookupRange = parseRange(rawArgs[1]);
      const returnRange = parseRange(rawArgs[2]);
      const ifNotFound = rawArgs[3] ? evalExpr(rawArgs[3], sheet) : '#N/A';

      for (let i = 0; i < lookupRange.length; i++) {
        const cell = lookupRange[i];
        const val = getCellValue(sheet, cell.row, cell.col);
        if (String(val).trim().toLowerCase() === String(lookupVal).trim().toLowerCase()) {
          if (i < returnRange.length) {
            return getCellValue(sheet, returnRange[i].row, returnRange[i].col);
          }
        }
      }
      return ifNotFound;
    }

    case 'INDEX': {
      const arrayRange = parseRange(rawArgs[0]);
      const rowNum = Number(evalExpr(rawArgs[1], sheet)) - 1;
      const colNum = rawArgs[2] ? Number(evalExpr(rawArgs[2], sheet)) - 1 : 0;

      const minRow = Math.min(...arrayRange.map((c) => c.row));
      const minCol = Math.min(...arrayRange.map((c) => c.col));

      return getCellValue(sheet, minRow + rowNum, minCol + colNum);
    }

    case 'MATCH': {
      const lookupVal = evalExpr(rawArgs[0], sheet);
      const rangeCells = parseRange(rawArgs[1]);

      for (let i = 0; i < rangeCells.length; i++) {
        const cell = rangeCells[i];
        const val = getCellValue(sheet, cell.row, cell.col);
        if (String(val).trim().toLowerCase() === String(lookupVal).trim().toLowerCase()) {
          return i + 1; // 1-based index
        }
      }
      return '#N/A';
    }

    case 'LEFT': {
      const text = String(evalExpr(rawArgs[0], sheet) ?? '');
      const count = rawArgs[1] !== undefined ? Number(evalExpr(rawArgs[1], sheet)) : 1;
      return text.substring(0, count);
    }

    case 'RIGHT': {
      const text = String(evalExpr(rawArgs[0], sheet) ?? '');
      const count = rawArgs[1] !== undefined ? Number(evalExpr(rawArgs[1], sheet)) : 1;
      return text.substring(Math.max(0, text.length - count));
    }

    case 'MID': {
      const text = String(evalExpr(rawArgs[0], sheet) ?? '');
      const start = Number(evalExpr(rawArgs[1], sheet)) - 1; // 1-based to 0-based
      const length = Number(evalExpr(rawArgs[2], sheet));
      return text.substring(start, start + length);
    }

    case 'LEN': {
      const text = String(evalExpr(rawArgs[0], sheet) ?? '');
      return text.length;
    }

    case 'TRIM': {
      const text = String(evalExpr(rawArgs[0], sheet) ?? '');
      return text.trim().replace(/\s+/g, ' ');
    }

    case 'UPPER': {
      return String(evalExpr(rawArgs[0], sheet) ?? '').toUpperCase();
    }

    case 'LOWER': {
      return String(evalExpr(rawArgs[0], sheet) ?? '').toLowerCase();
    }

    case 'PROPER': {
      const str = String(evalExpr(rawArgs[0], sheet) ?? '');
      return str.replace(/\b\w+/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
    }

    case 'CONCAT':
    case 'CONCATENATE': {
      let res = '';
      for (const a of rawArgs) {
        const vals = resolveRangeValues(a, sheet);
        for (const v of vals) {
          res += String(v ?? '');
        }
      }
      return res;
    }

    case 'SUBSTITUTE': {
      const text = String(evalExpr(rawArgs[0], sheet) ?? '');
      const oldText = String(evalExpr(rawArgs[1], sheet) ?? '');
      const newText = String(evalExpr(rawArgs[2], sheet) ?? '');
      return text.split(oldText).join(newText);
    }

    case 'TODAY': {
      return '2026-11-28';
    }

    case 'PMT': {
      // PMT(rate, nper, pv)
      const rate = Number(evalExpr(rawArgs[0], sheet));
      const nper = Number(evalExpr(rawArgs[1], sheet));
      const pv = Number(evalExpr(rawArgs[2], sheet));
      if (rate === 0) return -(pv / nper);
      const pmt = (pv * rate * Math.pow(1 + rate, nper)) / (1 - Math.pow(1 + rate, nper));
      return Math.round(pmt * 100) / 100;
    }

    default:
      throw new Error(`Function ${name} is not supported`);
  }
}

function matchCriteria(val: CellValue, criteria: CellValue): boolean {
  if (criteria === null || criteria === undefined) return val === null;
  const critStr = String(criteria).trim();
  const valStr = String(val ?? '').trim();

  if (critStr.startsWith('>=')) {
    return Number(val) >= Number(critStr.substring(2));
  }
  if (critStr.startsWith('<=')) {
    return Number(val) <= Number(critStr.substring(2));
  }
  if (critStr.startsWith('<>')) {
    return valStr.toLowerCase() !== critStr.substring(2).trim().toLowerCase();
  }
  if (critStr.startsWith('>')) {
    return Number(val) > Number(critStr.substring(1));
  }
  if (critStr.startsWith('<')) {
    return Number(val) < Number(critStr.substring(1));
  }
  return valStr.toLowerCase() === critStr.toLowerCase();
}

/**
 * Validate a student answer against target answers and evaluated value
 */
export function validateStudentAnswer(
  studentInput: string,
  targetFormulas: string[],
  targetValue: CellValue,
  sheet: SheetState
): { isCorrect: boolean; evaluatedValue: CellValue; message: string } {
  const trimmed = studentInput.trim();
  if (!trimmed) {
    return { isCorrect: false, evaluatedValue: null, message: 'Please enter a formula in the target cell.' };
  }

  const evalRes = evaluateFormula(trimmed, sheet);
  if (evalRes.error) {
    return { isCorrect: false, evaluatedValue: evalRes.value, message: `Formula Error: ${evalRes.error}` };
  }

  // Normalization check for formula structure
  const normStudent = trimmed.replace(/\s+/g, '').replace(/\$/g, '').toUpperCase();
  const matchesFormulaPattern = targetFormulas.some((tf) => {
    const normTarget = tf.replace(/\s+/g, '').replace(/\$/g, '').toUpperCase();
    return normStudent === normTarget;
  });

  // Value match check
  const valuesMatch =
    (typeof targetValue === 'number' && typeof evalRes.value === 'number' && Math.abs(evalRes.value - targetValue) < 0.01) ||
    String(evalRes.value).trim().toLowerCase() === String(targetValue).trim().toLowerCase();

  if (matchesFormulaPattern || (trimmed.startsWith('=') && valuesMatch)) {
    return {
      isCorrect: true,
      evaluatedValue: evalRes.value,
      message: 'Excellent! Your formula is correct and calculated the expected result.',
    };
  }

  if (valuesMatch && !trimmed.startsWith('=')) {
    return {
      isCorrect: false,
      evaluatedValue: evalRes.value,
      message: 'You entered a hardcoded number or text! In Excel, start with "=" and use cell references or formulas.',
    };
  }

  return {
    isCorrect: false,
    evaluatedValue: evalRes.value,
    message: `Result was "${evalRes.value}", but expected "${targetValue}". Review your formula arguments or references.`,
  };
}
