/* MathSonic · Motor matemático v0.1.0 — lexer, parser, AST, validador, evaluador, graficador, ajuste de curvas.
   Sin eval(): las ecuaciones se analizan y se evalúan solo mediante este analizador. */
(function (root) {
'use strict';
const VERSION = '0.1.0';
const E = m => { const e = new Error(m); e.mathsonic = true; return e; };
const FN = {sin:1,cos:1,tan:1,asin:1,acos:1,atan:1,sqrt:1,abs:1,exp:1,log:1,ln:1,floor:1,ceil:1,round:1,sign:1,mod:2,min:2,max:2};
const IMPL = {sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,
  sqrt:a=>a>=0?Math.sqrt(a):NaN, abs:Math.abs, exp:Math.exp, log:a=>a>0?Math.log(a):NaN, ln:a=>a>0?Math.log(a):NaN,
  floor:Math.floor, ceil:Math.ceil, round:Math.round, sign:Math.sign,
  mod:(a,b)=>b===0?NaN:a-b*Math.floor(a/b), min:Math.min, max:Math.max};

// ---------- Lexer ----------
function lex(s) {
  const t = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const rest = s.slice(i); let m;
    if ((m = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(rest))) { t.push({k:'num',v:parseFloat(m[0])}); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_][A-Za-z_0-9]*/.exec(rest))) { t.push({k:'id',v:m[0]}); i += m[0].length; continue; }
    if ((m = /^(<=|>=|==|<|>|=)/.exec(rest))) { t.push({k:'op',v:m[0]==='='?'==':m[0]}); i += m[0].length; continue; }
    if ('+-*/^(),'.includes(c)) { t.push({k:'op',v:c}); i++; continue; }
    throw E('Carácter no reconocido «' + c + '» (posición ' + (i + 1) + ')');
  }
  t.push({k:'end'}); return t;
}

// ---------- Parser (genera el AST) ----------
function parse(src) {
  src = src.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=(?!=)/i, '');
  if (!src.trim()) throw E('Escribe una ecuación.');
  const T = lex(src); let i = 0;
  const pk = () => T[i], nx = () => T[i++];
  const isOp = v => pk().k === 'op' && pk().v === v;
  const expect = v => { if (!isOp(v)) throw E(v === ')' ? 'Falta cerrar un paréntesis «)».' : 'Se esperaba «' + v + '».'); nx(); };
  const CMP = ['<','>','<=','>=','=='];
  function cmp() {
    const parts = [add()], ops = [];
    while (pk().k === 'op' && CMP.includes(pk().v)) { ops.push(nx().v); parts.push(add()); }
    return ops.length ? {t:'cmp',parts,ops} : parts[0];
  }
  function add() { let a = mul(); while (isOp('+') || isOp('-')) { const o = nx().v; a = {t:'bin',o,a,b:mul()}; } return a; }
  function mul() { let a = unary(); while (isOp('*') || isOp('/')) { const o = nx().v; a = {t:'bin',o,a,b:unary()}; } return a; }
  function unary() { if (isOp('-')) { nx(); return {t:'neg',a:unary()}; } if (isOp('+')) { nx(); return unary(); } return pow(); }
  function pow() { const b = atom(); if (isOp('^')) { nx(); return {t:'bin',o:'^',a:b,b:unary()}; } return b; }
  function atom() {
    const t = nx();
    if (t.k === 'num') return {t:'num',v:t.v};
    if (t.k === 'id') {
      if (isOp('(')) { nx(); const args = []; if (!isOp(')')) { do { args.push(cmp()); } while (isOp(',') && nx()); } expect(')'); return {t:'call',n:t.v,args}; }
      return {t:'var',n:t.v};
    }
    if (t.k === 'op' && t.v === '(') { const e = cmp(); expect(')'); return e; }
    throw E(t.k === 'end' ? 'La expresión está incompleta.' : 'Símbolo inesperado «' + t.v + '».');
  }
  const ast = cmp();
  if (pk().k !== 'end') throw E(pk().v === ')' ? 'Hay un paréntesis «)» de más.' : 'Símbolo inesperado «' + (pk().v ?? '') + '». ¿Falta un operador (por ejemplo * )?');
  return ast;
}

// ---------- Validador ----------
const constVal = n => n.t === 'num' ? n.v : (n.t === 'neg' && n.a.t === 'num' ? -n.a.v : null);
function validate(ast, vars) {
  const errors = [], warnings = [];
  const lt = o => o === '<' || o === '<=', gt = o => o === '>' || o === '>=';
  function chk(n) {
    const c = n.parts.map(constVal);
    for (let i = 0; i + 1 < n.ops.length; i++) {
      const a = c[i], b = c[i + 2], o1 = n.ops[i], o2 = n.ops[i + 1]; if (a == null || b == null) continue;
      let bad = false;
      if (lt(o1) && lt(o2)) bad = (o1 === '<=' && o2 === '<=') ? a > b : a >= b;
      else if (gt(o1) && gt(o2)) bad = (o1 === '>=' && o2 === '>=') ? a < b : a <= b;
      if (bad) warnings.push('Condición imposible «' + a + ' ' + o1 + ' … ' + o2 + ' ' + b + '»: ningún número real la cumple. No se corrige automáticamente.');
    }
  }
  (function w(n) {
    switch (n.t) {
      case 'var': if (!(n.n === 'pi' || n.n === 'e' || vars.includes(n.n))) errors.push('Variable o constante desconocida «' + n.n + '».'); break;
      case 'neg': w(n.a); break;
      case 'bin': w(n.a); w(n.b); break;
      case 'cmp': n.parts.forEach(w); chk(n); break;
      case 'call':
        if (n.n === 'piecewise') { if (n.args.length < 2) errors.push('piecewise necesita al menos una condición y un valor.'); }
        else if (!(n.n in FN)) errors.push('Función desconocida «' + n.n + '».');
        else if (n.args.length !== FN[n.n]) errors.push('«' + n.n + '» necesita ' + FN[n.n] + ' argumento(s) y recibió ' + n.args.length + '.');
        n.args.forEach(w);
    }
  })(ast);
  return {errors, warnings};
}

// ---------- Evaluador (dominio real) ----------
function ratio(b) { for (let q = 1; q <= 12; q++) { const p = Math.round(b * q); if (Math.abs(b * q - p) < 1e-9) return [p, q]; } return null; }
function rpow(a, b) {
  if (a >= 0 || Number.isInteger(b)) return Math.pow(a, b);
  const r = ratio(b);   // base negativa con exponente racional p/q, q impar: raíz real (p. ej. x^(2/3) = (∛x)²)
  if (r && r[1] % 2 === 1) { const m = Math.pow(-a, b); return Math.abs(r[0]) % 2 === 0 ? m : -m; }
  return NaN;
}
function ev(n, v) {
  switch (n.t) {
    case 'num': return n.v;
    case 'var': return n.n === 'pi' ? Math.PI : n.n === 'e' ? Math.E : v[n.n];
    case 'neg': return -ev(n.a, v);
    case 'bin': { const a = ev(n.a, v), b = ev(n.b, v);
      switch (n.o) { case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return b === 0 ? NaN : a / b; default: return rpow(a, b); } }
    case 'cmp': { const p = n.parts.map(q => ev(q, v));
      for (let i = 0; i < n.ops.length; i++) { const a = p[i], b = p[i + 1], o = n.ops[i];
        const ok = o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : o === '>=' ? a >= b : a === b; if (!ok) return 0; }
      return 1; }
    case 'call': {
      if (n.n === 'piecewise') { const a = n.args;
        for (let i = 0; i + 1 < a.length; i += 2) if (ev(a[i], v) === 1) return ev(a[i + 1], v);
        return a.length % 2 === 1 ? ev(a[a.length - 1], v) : NaN; }
      return IMPL[n.n](...n.args.map(q => ev(q, v)));
    }
  }
  return NaN;
}
function compile(src, vars) {
  vars = vars || ['x'];
  const r = {ok:false, errors:[], warnings:[], src};
  try {
    const ast = parse(src), v = validate(ast, vars);
    r.warnings = v.warnings;
    if (v.errors.length) { r.errors = v.errors; return r; }
    r.ast = ast; r.ok = true; r.f = x => ev(ast, {x});
  } catch (e) { if (!e.mathsonic) throw e; r.errors = [e.message]; }
  return r;
}

// ---------- Graficador: segmentos separados en huecos y asíntotas ----------
function sample(f, xmin, xmax, ymin, ymax, N) {
  const segs = []; let cur = [], invalid = 0, py = null; const R = ymax - ymin;
  for (let i = 0; i <= N; i++) {
    const x = xmin + (xmax - xmin) * i / N; let y;
    try { y = f(x); } catch (e) { y = NaN; }
    if (!Number.isFinite(y)) { invalid++; if (cur.length) segs.push(cur); cur = []; py = null; continue; }
    if (py !== null && Math.abs(y - py) > 1.5 * R) { segs.push(cur); cur = []; }
    cur.push([x, y]); py = y;
  }
  if (cur.length) segs.push(cur);
  return {segs, invalidRatio: invalid / (N + 1)};
}

// ---------- Análisis de dibujos ----------
function prepare(raw) {
  const s = raw.slice().sort((a, b) => a[0] - b[0]), out = [];
  for (const p of s) { const l = out[out.length - 1];
    if (l && Math.abs(l[0] - p[0]) < 1e-9) { l[1] = (l[1] * l[2] + p[1]) / (l[2] + 1); l[2]++; } else out.push([p[0], p[1], 1]); }
  return out.map(p => [p[0], p[1]]);
}
function solve(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let m = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r;
    [A[i], A[m]] = [A[m], A[i]]; [b[i], b[m]] = [b[m], b[i]];
    if (Math.abs(A[i][i]) < 1e-12) return null;
    for (let r = i + 1; r < n; r++) { const k = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= k * A[i][c]; b[r] -= k * b[i]; }
  }
  const x = new Array(n);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i]; }
  return x;
}
function fitPoly(pts, deg) {
  let mn = Infinity, mx = -Infinity; for (const p of pts) { if (p[0] < mn) mn = p[0]; if (p[0] > mx) mx = p[0]; }
  const c = (mn + mx) / 2, h = (mx - mn) / 2 || 1;
  const S = new Array(2 * deg + 1).fill(0), B = new Array(deg + 1).fill(0);
  for (const p of pts) { const u = (p[0] - c) / h; let q = 1;
    for (let k = 0; k <= 2 * deg; k++) { S[k] += q; if (k <= deg) B[k] += p[1] * q; q *= u; } }
  const A = []; for (let j = 0; j <= deg; j++) { A.push([]); for (let k = 0; k <= deg; k++) A[j].push(S[j + k]); }
  const coef = solve(A, B); if (!coef) return null;
  let se = 0, max = 0;
  for (const p of pts) { const u = (p[0] - c) / h; let y = 0; for (let k = deg; k >= 0; k--) y = y * u + coef[k];
    const d = Math.abs(y - p[1]); se += d * d; if (d > max) max = d; }
  return {deg, coef, c, h, mn, mx, rms: Math.sqrt(se / pts.length), max};
}
const fmt = n => String(+n.toPrecision(10));
function polyText(f) {
  const u = '((x-(' + fmt(f.c) + '))/' + fmt(f.h) + ')';
  const terms = f.coef.map((c, k) => { const t = c < 0 ? '(' + fmt(c) + ')' : fmt(c); return k === 0 ? t : k === 1 ? t + '*' + u : t + '*' + u + '^' + k; });
  return 'piecewise(' + fmt(f.mn) + ' <= x <= ' + fmt(f.mx) + ', ' + terms.join(' + ') + ')';
}
function interpolator(pts) {
  return x => { const n = pts.length; if (!n || x < pts[0][0] || x > pts[n - 1][0]) return NaN;
    let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m][0] <= x) lo = m; else hi = m; }
    const a = pts[lo], b = pts[hi]; return b[0] === a[0] ? a[1] : a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
}
function analyzeCurve(raw) {
  const pts = prepare(raw);
  if (pts.length < 3) return {ok:false, msg:'El trazo es demasiado corto para analizarlo.'};
  let mn = Infinity, mx = -Infinity; for (const p of pts) { if (p[1] < mn) mn = p[1]; if (p[1] > mx) mx = p[1]; }
  const yr = (mx - mn) || 1; let best = null, chosen = null;
  for (let d = 1; d <= 8 && d < pts.length - 1; d++) {
    const f = fitPoly(pts, d); if (!f) continue;
    if (!best || f.rms < best.rms) best = f;
    if (!chosen && f.rms <= 0.02 * yr) chosen = f;     // el grado más bajo con calidad suficiente
  }
  const pick = chosen || best;
  if (pick && pick.rms <= 0.05 * yr) return {ok:true, kind:'poly', text:polyText(pick), deg:pick.deg, rms:pick.rms, max:pick.max, yr};
  const step = Math.max(1, Math.floor(pts.length / 300)), keep = pts.filter((p, i) => i % step === 0 || i === pts.length - 1);
  return {ok:true, kind:'numeric', pts:keep, yr};
}

root.MS = {VERSION, parse, compile, sample, analyzeCurve, interpolator};
if (typeof module !== 'undefined') module.exports = root.MS;
})(typeof window !== 'undefined' ? window : globalThis);
