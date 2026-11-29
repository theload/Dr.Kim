// g01 나의 1년과 아이의 1년: 다시 뒤집을 수 있는 모래시계와 한 방향으로만 흐르며 싹이 트는 모래시계
module.exports = {
  W: 1200, H: 675, seed: 11,
  draw(d) {
    const { C } = d;
    function hourglass(cx, cy, w, h, sandColor, fillTop, opt) {
      const pw = w + 40, ph = 16;
      d.rect(cx - pw / 2, cy - h / 2 - ph, pw, ph, { fill: C.soft, fillStyle: 'hachure', hachureGap: 7 });
      d.rect(cx - pw / 2, cy + h / 2, pw, ph, { fill: C.soft, fillStyle: 'hachure', hachureGap: 7 });
      d.line(cx - pw / 2 + 10, cy - h / 2, cx - pw / 2 + 10, cy + h / 2);
      d.line(cx + pw / 2 - 10, cy - h / 2, cx + pw / 2 - 10, cy + h / 2);
      const neck = 10;
      d.poly([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + neck, cy], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2], [cx - neck, cy]], { strokeWidth: 2.4 });
      // 위쪽 모래
      const t = fillTop, yTop = cy - h / 2 + (h / 2) * (1 - t);
      const half = (w / 2 - neck) * t + neck;
      d.poly([[cx - half + 6, yTop + 6], [cx + half - 6, yTop + 6], [cx + neck - 2, cy - 4], [cx - neck + 2, cy - 4]], { fill: sandColor, fillStyle: 'solid', stroke: 'none', ...opt });
      // 떨어지는 줄기
      d.line(cx, cy, cx, cy + h / 2 - 40, { stroke: sandColor, strokeWidth: 3 });
      // 아래 더미
      d.path(`M ${cx - w / 2 + 14} ${cy + h / 2 - 4} Q ${cx} ${cy + h / 2 - 70} ${cx + w / 2 - 14} ${cy + h / 2 - 4} Z`, { fill: sandColor, fillStyle: 'solid', stroke: 'none' });
    }

    // 바닥선
    d.line(90, 545, 1110, 545, { stroke: C.soft, strokeWidth: 1.8, roughness: 2 });

    // 왼쪽: 나의 1년 (뒤집으면 다시 시작)
    hourglass(360, 345, 190, 300, C.sand, 0.55);
    d.arc(360, 345, 380, 400, Math.PI * 1.15, Math.PI * 1.85, { stroke: C.soft, strokeWidth: 2 });
    d.poly([[524, 222], [546, 238], [520, 248]], { stroke: C.soft, fill: C.soft, fillStyle: 'solid', strokeWidth: 1.5 });
    d.arc(360, 345, 380, 400, Math.PI * 0.15, Math.PI * 0.85, { stroke: C.soft, strokeWidth: 2 });
    d.poly([[196, 468], [174, 452], [200, 442]], { stroke: C.soft, fill: C.soft, fillStyle: 'solid', strokeWidth: 1.5 });

    // 오른쪽: 아이의 1년 (한 방향, 아래에서 싹이 틈)
    hourglass(840, 345, 190, 300, C.cobalt, 0.4, { fillStyle: 'solid' });
    // 싹
    d.curve([[866, 468], [862, 440], [868, 412]], { stroke: C.leaf, strokeWidth: 3 });
    d.path('M 868 427 C 886 407 911 407 922 414 C 910 432 886 436 868 427 Z', { fill: C.leaf, fillStyle: 'solid', stroke: C.leaf, strokeWidth: 1.5 });
    d.path('M 865 440 C 852 426 836 426 828 432 C 838 446 852 448 865 440 Z', { fill: C.leaf, fillStyle: 'solid', stroke: C.leaf, strokeWidth: 1.5 });
    // 한 방향 화살표
    d.line(700, 610, 990, 610, { stroke: C.cobalt, strokeWidth: 2.6 });
    d.poly([[990, 598], [1014, 610], [990, 622]], { stroke: C.cobalt, fill: C.cobalt, fillStyle: 'solid', strokeWidth: 1.5 });

    // 흩어진 모래 몇 알
    d.dots(240, 575, 30, 9, { fill: C.sand });
    d.dots(980, 575, 26, 7, { fill: C.sky });
  },
};
