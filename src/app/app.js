/* MathSonic v1.0 · Interfaz y biblioteca - compatibilidad Electron */
(function () {
'use strict';

const isElectron = typeof window !== 'undefined' && window.process?.type === 'renderer';
const $ = id => document.getElementById(id);
const KEY = 'mathsonic.biblioteca.v1';

const S = {
  mode: 'eq', f: null, kind: null, pts: null, fit: null, raw: [], err: false,
  inv: 0, drawing: false, dirty: false,
  view: { xmin: -10, xmax: 10, ymin: -5, ymax: 5 }
};

const cv = $('cv'), g = cv.getContext('2d');
const W = () => cv.getBoundingClientRect().width;
const H = () => cv.getBoundingClientRect().height;
const px = x => (x - S.view.xmin) / (S.view.xmax - S.view.xmin) * W();
const py = y => H() - (y - S.view.ymin) / (S.view.ymax - S.view.ymin) * H();
const nice = r => {
  const e = Math.pow(10, Math.floor(Math.log10(r / 8)));
  const m = r / 8 / e;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e;
};
const say = (id, text, cls) => {
  const el = $(id);
  el.textContent = text;
  el.className = 'msg ' + (cls || '');
};
const num = (id, d) => {
  const v = parseFloat($(id).value);
  return Number.isFinite(v) ? v : d;
};

function resize() {
  const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
  cv.width = r.width * d;
  cv.height = r.height * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  draw();
}

function draw() {
  const v = S.view, w = W(), h = H();
  g.clearRect(0, 0, w, h);
  g.font = '11px sans-serif';
  g.fillStyle = '#7f89c4';
  g.strokeStyle = '#1d2350';
  g.lineWidth = 1;
  const sx = nice(v.xmax - v.xmin), sy = nice(v.ymax - v.ymin);

  for (let x = Math.ceil(v.xmin / sx) * sx; x <= v.xmax; x += sx) {
    g.beginPath();
    g.moveTo(px(x), 0);
    g.lineTo(px(x), h);
    g.stroke();
    g.fillText(+x.toPrecision(6), px(x) + 3, Math.min(h - 4, Math.max(12, py(0) + 12)));
  }

  for (let y = Math.ceil(v.ymin / sy) * sy; y <= v.ymax; y += sy) {
    g.beginPath();
    g.moveTo(0, py(y));
    g.lineTo(w, py(y));
    g.stroke();
    g.fillText(+y.toPrecision(6), Math.min(w - 30, Math.max(4, px(0) + 4)), py(y) - 3);
  }

  g.strokeStyle = '#6f7bd0';
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(px(0), 0);
  g.lineTo(px(0), h);
  g.moveTo(0, py(0));
  g.lineTo(w, py(0));
  g.stroke();

  if (S.raw.length) {
    g.strokeStyle = '#ffb347';
    g.globalAlpha = S.f ? .35 : 1;
    g.lineWidth = 2;
    g.beginPath();
    S.raw.forEach((p, i) => i ? g.lineTo(px(p[0]), py(p[1])) : g.moveTo(px(p[0]), py(p[1])));
    g.stroke();
    g.globalAlpha = 1;
  }

  if (S.f) {
    const r = MS.sample(S.f, v.xmin, v.xmax, v.ymin, v.ymax, Math.max(200, Math.floor(w * 1.5)));
    S.inv = r.invalidRatio;
    g.strokeStyle = '#3ee0cf';
    g.lineWidth = 2.2;
    for (const s of r.segs) {
      g.beginPath();
      s.forEach((p, i) => i ? g.lineTo(px(p[0]), py(p[1])) : g.moveTo(px(p[0]), py(p[1])));
      g.stroke();
    }
  }
}

function syncView() {
  for (const k of ['xmin', 'xmax', 'ymin', 'ymax']) $(k).value = +S.view[k].toPrecision(6);
}

function describe() {
  if (!S.f) return say('rep', S.mode === 'draw' ? 'Plano limpio. Dibuja una curva.' : '', 'mut');
  let t;
  if (S.kind === 'eq') t = 'Representación: función escrita por ti, evaluada exactamente como está escrita.';
  else if (S.kind === 'poly') t = 'Representación: APROXIMACIÓN polinómica de grado ' + S.fit.deg + ' (error medio ' + S.fit.rms.toPrecision(2) + ', error máximo ' + S.fit.max.toPrecision(2) + '). No es la ecuación original de tu dibujo; puedes editar la fórmula y la gráfica se actualiza.';
  else t = 'Representación: INTERPOLACIÓN NUMÉRICA (' + S.pts.length + ' puntos unidos con rectas). No se encontró una fórmula sencilla que describa bien tu dibujo, y no se inventa una.';
  if (S.inv > 0.001) t += ' Hay un ' + Math.round(S.inv * 100) + '% del rango visible sin valores reales (no se dibuja ni se suena ahí).';
  say('rep', t, S.kind === 'eq' ? 'good' : 'warn');
}

function setEquation(text, origin) {
  if (!text.trim()) {
    S.f = null;
    S.kind = null;
    S.err = false;
    say('eqMsg', '');
    describe();
    return draw();
  }

  const c = MS.compile(text);
  if (!c.ok) {
    S.err = true;
    say('eqMsg', 'No se puede interpretar: ' + c.errors.join(' '), 'err');
    return;
  }

  S.err = false;
  S.f = c.f;

  if (origin === 'user') {
    S.kind = 'eq';
    S.fit = null;
    S.pts = null;
    S.raw = [];
    S.dirty = true;
  }

  say('eqMsg', c.warnings.length ? 'Aviso: ' + c.warnings.join(' ') : 'Ecuación válida.', c.warnings.length ? 'warn' : 'good');
  describe();
  draw();
}

let tm;
$('eq').addEventListener('input', () => {
  clearTimeout(tm);
  tm = setTimeout(() => setEquation($('eq').value, 'user'), 200);
});

function reset() {
  S.f = null;
  S.kind = null;
  S.fit = null;
  S.pts = null;
  S.raw = [];
  S.err = false;
  $('eq').value = '';
  say('eqMsg', '');
  describe();
  draw();
}

function setMode(m) {
  if (m === S.mode) return;
  if (m === 'draw' && S.dirty && !confirm('Hay cambios sin guardar. Si sigues, el plano se limpiará. ¿Continuar?')) return;
  S.mode = m;
  $('mDraw').setAttribute('aria-pressed', m === 'draw');
  $('mEq').setAttribute('aria-pressed', m === 'eq');

  if (m === 'draw') {
    reset();
    S.dirty = false;
  } else describe();
}

$('mDraw').onclick = () => setMode('draw');
$('mEq').onclick = () => setMode('eq');
$('clear').onclick = () => {
  if (S.dirty && !confirm('Hay cambios sin guardar. ¿Limpiar de todos modos?')) return;
  reset();
  S.dirty = false;
};

function addPt(e) {
  const r = cv.getBoundingClientRect();
  S.raw.push([ix(e.clientX - r.left), iy(e.clientY - r.top)]);
  draw();
}

cv.addEventListener('pointerdown', e => {
  if (S.mode !== 'draw') return;
  cv.setPointerCapture(e.pointerId);
  S.raw = [];
  S.f = null;
  S.drawing = true;
  addPt(e);
});

cv.addEventListener('pointermove', e => {
  if (S.drawing) addPt(e);
});

cv.addEventListener('pointerup', () => {
  if (!S.drawing) return;
  S.drawing = false;
  const r = MS.analyzeCurve(S.raw);

  if (!r.ok) {
    say('eqMsg', r.msg, 'err');
    return;
  }

  S.dirty = true;

  if (r.kind === 'poly') {
    S.fit = r;
    $('eq').value = r.text;
    S.kind = 'poly';
    const c = MS.compile(r.text);
    S.f = c.f;
    S.err = false;
    say('eqMsg', 'Fórmula generada a partir de tu dibujo (editable).', 'good');
  } else {
    S.pts = r.pts;
    S.fit = null;
    S.kind = 'numeric';
    S.f = MS.interpolator(r.pts);
    S.err = false;
    $('eq').value = '';
    say('eqMsg', 'Sin fórmula: la curva se conserva como puntos.', 'warn');
  }

  describe();
  draw();
});

function applyView() {
  const v = {
    xmin: num('xmin', -10),
    xmax: num('xmax', 10),
    ymin: num('ymin', -5),
    ymax: num('ymax', 5)
  };

  if (v.xmin >= v.xmax || v.ymin >= v.ymax) {
    return say('eqMsg', 'Los mínimos deben ser menores que los máximos.', 'err');
  }

  S.view = v;
  draw();
  describe();
}

$('applyView').onclick = applyView;

cv.addEventListener('wheel', e => {
  e.preventDefault();
  const r = cv.getBoundingClientRect();
  const f = e.deltaY > 0 ? 1.15 : 1 / 1.15;
  const cx = ix(e.clientX - r.left);
  const cy = iy(e.clientY - r.top);
  const v = S.view;
  S.view = {
    xmin: cx - (cx - v.xmin) * f,
    xmax: cx + (v.xmax - cx) * f,
    ymin: cy - (cy - v.ymin) * f,
    ymax: cy + (v.ymax - cy) * f
  };
  syncView();
  draw();
}, { passive: false });

// ---- Sonido ----
function params() {
  return {
    mode: $('sMode').value,
    dur: Math.min(30, Math.max(0.5, num('sDur', 4))),
    base: Math.max(20, num('sBase', 220)),
    scale: $('sScale').value,
    fmin: Math.max(20, num('sFmin', 110)),
    fmax: Math.min(8000, num('sFmax', 880)),
    xmin: S.view.xmin,
    xmax: S.view.xmax,
    ymin: S.view.ymin,
    ymax: S.view.ymax
  };
}

function renderNow() {
  if (!S.f) {
    say('sMsg', 'Primero dibuja una curva o escribe una ecuación.', 'err');
    return null;
  }

  if (S.err) {
    say('sMsg', 'La ecuación tiene un error: corrígela antes de reproducir.', 'err');
    return null;
  }

  const p = params();

  if (p.fmin >= p.fmax) {
    say('sMsg', 'La frecuencia mínima debe ser menor que la máxima.', 'err');
    return null;
  }

  const r = MSAudio.render(S.f, p);
  say('sMsg', r.note + (r.invalidRatio > 0.001 ? ' Tramos sin valor real: ' + Math.round(r.invalidRatio * 100) + '% (suenan como silencio).' : ''), r.invalidRatio > 0.001 ? 'warn' : 'mut');
  return r;
}

$('play').onclick = () => {
  const r = renderNow();
  if (r) MSAudio.play(r.samples);
};

$('stop').onclick = () => MSAudio.stop();

$('wav').onclick = () => {
  const r = renderNow();
  if (r) download(MSAudio.toWav(r.samples), (($('pName').value.trim() || 'mathsonic') + '.wav'));
};

function download(blob, name) {
  if (isElectron && window.electronAPI?.saveFile) {
    window.electronAPI.saveFile(name, blob);
  } else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
}

// ---- Biblioteca (almacenamiento local) ----
const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {
    return [];
  }
};

const store = l => {
  try {
    localStorage.setItem(KEY, JSON.stringify(l));
    return true;
  } catch (e) {
    say('libMsg', 'No se pudo guardar en este navegador: ' + e.message, 'err');
    return false;
  }
};

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function snapshot(name) {
  const p = params();
  return {
    format: 'MATHSONIC_PROJECT',
    schemaVersion: 1,
    type: 'expresion',
    id: uid(),
    name,
    created: new Date().toISOString(),
    modified: new Date().toISOString(),
    expression: {
      text: $('eq').value,
      kind: S.kind,
      fit: S.fit ? { deg: S.fit.deg, rms: S.fit.rms, max: S.fit.max } : null,
      pts: S.kind === 'numeric' ? S.pts : null
    },
    view: Object.assign({}, S.view),
    sound: { mode: p.mode, dur: p.dur, base: p.base, scale: p.scale, fmin: p.fmin, fmax: p.fmax },
    engine: { mathVersion: MS.VERSION, audioVersion: MSAudio.VERSION }
  };
}

function validProject(o) {
  return o && o.format === 'MATHSONIC_PROJECT' && o.schemaVersion === 1 && typeof o.name === 'string' && o.expression && o.view && o.sound &&
    (o.expression.kind === 'numeric' ? Array.isArray(o.expression.pts) : typeof o.expression.text === 'string');
}

function open(o) {
  S.view = Object.assign({}, o.view);
  syncView();
  S.mode = 'eq';
  $('mEq').setAttribute('aria-pressed', true);
  $('mDraw').setAttribute('aria-pressed', false);

  const s = o.sound;
  $('sMode').value = s.mode;
  $('sDur').value = s.dur;
  $('sBase').value = s.base;
  $('sScale').value = s.scale;
  $('sFmin').value = s.fmin;
  $('sFmax').value = s.fmax;

  S.raw = [];
  S.fit = o.expression.fit ? Object.assign({}, o.expression.fit) : null;
  $('pName').value = o.name;

  if (o.expression.kind === 'numeric') {
    S.pts = o.expression.pts;
    S.kind = 'numeric';
    S.f = MS.interpolator(S.pts);
    S.err = false;
    $('eq').value = '';
    say('eqMsg', 'Curva numérica abierta.', 'warn');
  } else {
    $('eq').value = o.expression.text;
    setEquation(o.expression.text, 'open');
    S.kind = o.expression.kind || 'eq';
    if (S.kind === 'poly' && !S.fit) S.kind = 'eq';
  }

  S.dirty = false;
  describe();
  draw();
}

function renderLib() {
  const l = load();
  $('lib').innerHTML = l.length ? '' : '<li class="mut">Aún no hay creaciones guardadas.</li>';

  for (const o of l) {
    const li = document.createElement('li');
    li.className = 'item';
    li.dataset.id = o.id;
    const b = document.createElement('b');
    b.textContent = o.name;
    li.appendChild(b);
    const d = document.createElement('span');
    d.className = 'mut';
    d.textContent = new Date(o.modified).toLocaleString('es') + ' · ' + (o.expression.kind === 'numeric' ? 'curva numérica' : 'ecuación');
    li.appendChild(d);
    li.appendChild(document.createElement('br'));

    for (const [a, t] of [['open', 'Abrir'], ['play', 'Reproducir'], ['dup', 'Duplicar'], ['ren', 'Renombrar'], ['exp', 'Exportar'], ['del', 'Eliminar']]) {
      const bt = document.createElement('button');
      bt.dataset.a = a;
      bt.textContent = t;
      li.appendChild(bt);
    }

    $('lib').appendChild(li);
  }
}

$('save').onclick = () => {
  if (!S.f || S.err) return say('libMsg', 'No hay una creación válida para guardar.', 'err');

  const name = $('pName').value.trim();
  if (!name) return say('libMsg', 'Escribe un nombre para la creación.', 'err');

  const l = load();
  const ex = l.findIndex(o => o.name === name);

  if (ex >= 0) {
    if (!confirm('Ya existe "' + name + '". ¿Sobrescribirla?')) return;
    const n = snapshot(name);
    n.id = l[ex].id;
    n.created = l[ex].created;
    l[ex] = n;
  } else {
    l.unshift(snapshot(name));
  }

  if (store(l)) {
    S.dirty = false;
    say('libMsg', 'Guardada: ' + name, 'good');
    renderLib();
  }
};

// ---- Ejemplos ----
const EXAMPLES = [
  { name: 'Onda seno simple', equation: 'sin(x)', mode: 'onda', dur: 4, base: 220, fmin: 110, fmax: 880 },
  { name: 'Onda cuadrada con armónicos', equation: 'abs(sin(x)) + 0.5*sin(2*x) + 0.25*sin(3*x) + 0.125*sin(4*x)', mode: 'onda', dur: 4, base: 220, fmin: 110, fmax: 880 },
  { name: 'Evolución exponencial', equation: 'exp(-x/2)*sin(3*x)', mode: 'onda', dur: 4, base: 330, fmin: 110, fmax: 880 },
  { name: 'Patrón por tramos', equation: 'piecewise(x<1, 1, x<2, 0, x<3, 0.5, 0)', mode: 'onda', dur: 4, base: 110, fmin: 110, fmax: 880 },
  { name: 'Onda triangular', equation: 'abs(2*(x % 1) - 1)', mode: 'onda', dur: 4, base: 220, fmin: 110, fmax: 880 },
  { name: 'Síntesis aditiva', equation: '0.4*sin(x) + 0.25*sin(2*x) + 0.15*sin(3*x) + 0.1*sin(4*x)', mode: 'onda', dur: 4, base: 110, fmin: 110, fmax: 880 },
  { name: 'Secuencia ascendente (melodía)', equation: 'sin(x * 2*pi/4) * (1.5 - cos(x*4)/2)', mode: 'melodico', dur: 4, base: 220, fmin: 110, fmax: 880, scale: 'mayor' },
  { name: 'Eco simulado', equation: 'sin(x) + 0.3*sin(x-2) + 0.1*sin(x-4)', mode: 'onda', dur: 4, base: 220, fmin: 110, fmax: 880 }
];

function loadExample(name) {
  const ex = EXAMPLES.find(e => e.name === name);
  if (!ex) return;

  setEquation(ex.equation, 'example');
  S.mode = 'eq';
  $('mEq').setAttribute('aria-pressed', true);
  $('mDraw').setAttribute('aria-pressed', false);

  $('sMode').value = ex.mode;
  $('sDur').value = ex.dur;
  $('sBase').value = ex.base;
  $('sFmin').value = ex.fmin;
  $('sFmax').value = ex.fmax;
  if (ex.scale) $('sScale').value = ex.scale;

  say('libMsg', 'Ejemplo cargado: ' + ex.name, 'good');
}

function showExamples() {
  const modal = $('examplesModal');
  const list = $('examplesList');
  list.innerHTML = '';

  for (const ex of EXAMPLES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'text-align:left;background:#10142e;border:1px solid var(--line);border-radius:7px;padding:10px 12px;cursor:pointer;color:var(--txt)';
    b.textContent = '♪ ' + ex.name;
    const sub = document.createElement('div');
    sub.style.cssText = 'color:var(--mut);font-size:12px;margin-top:2px';
    sub.textContent = ex.equation;
    b.appendChild(sub);
    b.onclick = () => {
      loadExample(ex.name);
      modal.style.display = 'none';
    };
    list.appendChild(b);
  }

  modal.style.display = 'flex';
}

$('closeExamples').onclick = () => { $('examplesModal').style.display = 'none'; };
$('examplesModal').addEventListener('click', (e) => {
  if (e.target === $('examplesModal')) $('examplesModal').style.display = 'none';
});

$('loadExamples').onclick = showExamples;

$('lib').addEventListener('click', e => {
  const bt = e.target.closest('button');
  if (!bt) return;
  const a = bt.dataset.a;
  const li = bt.closest('li');
  if (!li) return;
  const i = $('lib').children.indexOf(li);
  const l = load();

  if (i < 0) return;

  const o = l[i];

  if (a === 'open') {
    if (S.dirty && !confirm('Hay cambios sin guardar. ¿Abrir de todos modos?')) return;
    open(o);
    say('libMsg', 'Abierta: ' + o.name, 'good');
  }

  if (a === 'play') {
    open(o);
    const r = renderNow();
    if (r) MSAudio.play(r.samples);
  }

  if (a === 'dup') {
    const c = JSON.parse(JSON.stringify(o));
    c.id = uid();
    c.name = o.name + ' (copia)';
    c.modified = new Date().toISOString();
    l.splice(i + 1, 0, c);
    store(l);
    renderLib();
  }

  if (a === 'ren') {
    const n = (prompt('Nuevo nombre:', o.name) || '').trim();
    if (n) {
      o.name = n;
      o.modified = new Date().toISOString();
      store(l);
      renderLib();
    }
  }

  if (a === 'exp') {
    download(new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' }), o.name + '.mathsonic.json');
  }

  if (a === 'del') {
    if (confirm('¿Eliminar "' + o.name + '"? No se puede deshacer.')) {
      l.splice(i, 1);
      store(l);
      renderLib();
    }
  }
});

$('imp').addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) return;

  const rd = new FileReader();
  rd.onload = () => {
    try {
      const o = JSON.parse(rd.result);
      if (!validProject(o)) throw new Error('el archivo no es un proyecto MathSonic compatible (versión 1).');

      o.id = uid();
      o.modified = new Date().toISOString();
      const l = load();
      l.unshift(o);

      if (store(l)) {
        renderLib();
        say('libMsg', 'Importada: ' + o.name, 'good');
      }
    } catch (err) {
      say('libMsg', 'No se pudo importar: ' + err.message, 'err');
    }

    e.target.value = '';
  };
  rd.readAsText(f);
});

window.addEventListener('beforeunload', e => {
  if (S.dirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});

window.addEventListener('resize', resize);

// ---- Auto-updater ----
const updateModal = $('updateModal');
const updateMsg = $('updateMsg');
const skipUpdateBtn = $('skipUpdate');
const installUpdateBtn = $('installUpdate');

let updateInfo = null;

function showUpdateModal(info) {
  updateInfo = info;
  updateMsg.textContent = info.releaseName + ' - ' + (info.releaseName || 'Nueva versión disponible');
  updateModal.style.display = 'flex';
}

function hideUpdateModal() {
  updateModal.style.display = 'none';
  updateInfo = null;
}

skipUpdateBtn.onclick = () => {
  hideUpdateModal();
};

installUpdateBtn.onclick = () => {
  if (window.electronAPI?.quitAndInstall) {
    window.electronAPI.quitAndInstall();
  }
};

window.electronAPI?.onUpdateDownloaded((info) => {
  showUpdateModal(info);
});

syncView();
renderLib();
resize();
})();