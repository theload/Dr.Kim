// 손그림 느낌 삽화 생성기 (rough.js). 사용: node sketch.js <scene.js> <out.svg>
// scene.js는 module.exports = (d) => { ... } 형태로 d의 그리기 함수를 부른다.
const rough = require('roughjs/bundled/rough.cjs.js');
const fs = require('fs');
const path = require('path');

const PALETTE = {
  paper: '#ffffff',
  ink: '#22252b',
  soft: '#8a8f99',
  cobalt: '#2448b8',
  sky: '#c9d6f5',
  sand: '#e8c77a',
  leaf: '#5f9a6b',
  blush: '#f2c4b8',
};

function make(W, H, seed) {
  const gen = rough.generator();
  const parts = [];
  const base = { seed, roughness: 1.4, bowing: 1.2, strokeWidth: 2.2, stroke: PALETTE.ink };
  const emit = (drawable) => {
    for (const p of gen.toPaths(drawable)) {
      parts.push(`<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || 'none'}" stroke-linecap="round" stroke-linejoin="round"/>`);
    }
  };
  const o = (opt) => Object.assign({}, base, opt || {});
  const d = {
    W, H, C: PALETTE,
    line: (x1, y1, x2, y2, opt) => emit(gen.line(x1, y1, x2, y2, o(opt))),
    rect: (x, y, w, h, opt) => emit(gen.rectangle(x, y, w, h, o(opt))),
    circle: (x, y, r, opt) => emit(gen.circle(x, y, r * 2, o(opt))),
    ellipse: (x, y, w, h, opt) => emit(gen.ellipse(x, y, w, h, o(opt))),
    poly: (pts, opt) => emit(gen.polygon(pts, o(opt))),
    path: (dstr, opt) => emit(gen.path(dstr, o(opt))),
    curve: (pts, opt) => emit(gen.curve(pts, o(opt))),
    arc: (x, y, w, h, a0, a1, opt) => emit(gen.arc(x, y, w, h, a0, a1, false, o(opt))),
    raw: (svg) => parts.push(svg),
    dots: (cx, cy, r, n, opt) => {
      // 모래·흙 같은 작은 점
      let s = seed;
      const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < n; i++) {
        const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * r;
        parts.push(`<circle cx="${(cx + Math.cos(a) * rr).toFixed(1)}" cy="${(cy + Math.sin(a) * rr * 0.6).toFixed(1)}" r="${(1.2 + rnd() * 1.6).toFixed(1)}" fill="${(opt && opt.fill) || PALETTE.sand}"/>`);
      }
    },
  };
  return { d, svg: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${PALETTE.paper}"/>${parts.join('')}</svg>` };
}

if (require.main === module) {
  const [sceneFile, out] = process.argv.slice(2);
  const scene = require(path.resolve(sceneFile));
  const { d, svg } = make(scene.W || 1200, scene.H || 675, scene.seed || 7);
  scene.draw(d);
  // 좌표를 정수로 반올림해 크기를 줄임 (db에 그대로 넣기 때문)
  const small = svg().replace(/(\d+\.\d+)/g, (m) => String(Math.round(parseFloat(m)))).replace(/\s+/g, ' ');
  fs.writeFileSync(out, small);
  console.log('wrote', out);
}
module.exports = { make, PALETTE };
