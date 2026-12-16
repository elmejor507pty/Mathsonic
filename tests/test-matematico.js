// Pruebas del motor matemático. Ejecutar con:  node tests/test-matematico.js
const MS = require('../src/math-engine/motor-matematico.js'), A = require('../src/audio-engine/motor-audio.js');
let ok = 0, fail = 0;
const t = (n, c) => { if (c) { ok++; console.log('  OK   ' + n); } else { fail++; console.log('  FALLO ' + n); } };
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const F = (s) => MS.compile(s);
t('seno', near(F('sin(x)').f(Math.PI / 2), 1));
t('precedencia 2+3*4^2=50', near(F('2+3*4^2').f(0), 50));
t('menos unario -x^2', near(F('-x^2').f(3), -9));
t('prefijo y=', near(F('y=x+1').f(2), 3));
t('parábola', near(F('x^2').f(-3), 9));
t('mod negativo mod(-1,4)=3', near(F('mod(-1,4)').f(0), 3));
t('1/x en 0 no es valor', Number.isNaN(F('1/x').f(0)));
t('sqrt(-1) no se convierte en 0', Number.isNaN(F('sqrt(x)').f(-1)));
const f1 = F('y=tan(x^(2/3))'); t('Fórmula 1 compila', f1.ok);
t('Fórmula 1: x^(2/3) real para x negativo', near(f1.f(-8), Math.tan(4)));
const f2 = F('y=3*exp(-0.5*floor(mod(x,4)))*sqrt(sin(2*pi*x))-1.2'); t('Fórmula 2 compila', f2.ok);
t('Fórmula 2 valor válido (x=0.25 → 1.8)', near(f2.f(0.25), 1.8));
t('Fórmula 2 sin valor real (x=0.75)', Number.isNaN(f2.f(0.75)));
const f3 = F(`piecewise(
 mod(x+1,4) < 0.5, tan(pi*mod(x,1) - 0.52),
 0.96 < mod(x,1) < 0.75, 6 + exp(-6*mod(x,1)) + 2.5*sin(170*pi*mod(x,1)),
 piecewise(mod(x,1) < 0.5, -13 + 21*exp(-x) - 8*mod(x,1), 0)
)`);
t('Fórmula 3 compila', f3.ok);
t('Fórmula 3 advierte condición imposible', f3.warnings.some(w => w.includes('imposible')));
t('Fórmula 3 evalúa sin error', Number.isFinite(f3.f(1.7)));
const f4 = F(`(
  piecewise(mod(x,1) < 0.5, 6 + exp(-6*mod(x,1)) + 2.5*sin(170*pi*mod(x,1)),
  mod(x,1) < 0.75, 2.5*sin(48*pi*mod(x,1)) + 3,
  -13 + 21*exp(-8*mod(x,1))
) / 7.86`);
t('Fórmula 4 (tal cual) se rechaza: falta un paréntesis', !f4.ok && f4.errors[0].includes('paréntesis'));
t('error: función desconocida', !F('foo(x)').ok);
t('error: expresión incompleta', !F('sin(').ok);
t('error: variable desconocida', !F('x+z').ok);
t('1/x no dibuja línea sobre la asíntota', MS.sample(F('1/x').f, -5, 5, -5, 5, 200).segs.length >= 2);
const pts = []; for (let i = 0; i <= 200; i++) { const x = -10 + i / 10; pts.push([x, 0.1 * x * x + (Math.random() - .5) * 0.02]); }
const r = MS.analyzeCurve(pts);
t('dibujo parabólico → aproximación polinómica', r.ok && r.kind === 'poly');
t('la expresión resultante se puede volver a compilar y coincide', r.kind === 'poly' && near(F(r.text).f(5), 2.5, 0.1));
const au = A.render(F('sin(x)').f, {mode: 'onda', dur: 0.5, xmin: 0, xmax: 2 * Math.PI, ymin: -1, ymax: 1, base: 220, fmin: 110, fmax: 880, scale: 'continua'});
t('audio onda: genera muestras no vacías', au.samples.length === 22050 && au.samples.some(v => Math.abs(v) > 0.1));
const am = A.render(F('x').f, {mode: 'melodico', dur: 0.5, xmin: -5, xmax: 5, ymin: -5, ymax: 5, base: 220, fmin: 110, fmax: 880, scale: 'mayor'});
t('audio melódico: genera muestras', am.samples.some(v => Math.abs(v) > 0.1));
t('WAV con cabecera RIFF', A.toWav(au.samples).size === 44 + 22050 * 2);
console.log(`\n${ok} correctas, ${fail} fallidas`); process.exit(fail ? 1 : 0);
