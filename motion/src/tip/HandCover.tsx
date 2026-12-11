import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISPLAY} from '../fonts';

/** Handwritten cover on watercolour paper. Each glyph gets its own small tilt / size / baseline wobble (seeded),
 *  edges are roughened with a displacement filter and the ink is streaked like a felt marker. {word} = accent colour. */
export type HandLine = {text: string; c?: 'k' | 'r' | 'b'; size?: number; rot?: number; acc?: 'k' | 'r' | 'b'; dx?: number};
const INK = {k: '#1E1E22', r: '#E2312E', b: '#2441D6'};
const PAPER = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="5" seed="7"/><feDiffuseLighting lighting-color="#fff" surfaceScale="1.6"><feDistantLight azimuth="45" elevation="62"/></feDiffuseLighting></filter><rect width="600" height="600" filter="url(#n)"/></svg>')}")`;
const FINE = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.38  0 0 0 0 0.35  0 0 0 0.10 0"/></filter><rect width="300" height="300" filter="url(#g)"/></svg>')}")`;
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const FONTS: Record<string, {f: string; w: number; st: number; sc: number}> = {
  pen: {f: DISPLAY.hand, w: 400, st: 3.2, sc: 1}, gaegu: {f: 'Gaegu', w: 700, st: 1.2, sc: 0.86}, brush: {f: 'Nanum Brush Script', w: 400, st: 1.5, sc: 1.02}, gamja: {f: 'Gamja Flower', w: 400, st: 2.2, sc: 0.9},
};

export const HandCover: React.FC<{lines: HandLine[]; top?: number; font?: string; seed?: number; jit?: number}> = ({lines, top = 600, font = 'pen', seed = 3, jit = 1}) => {
  const F = FONTS[font] ?? FONTS.pen; let n = seed * 100;
  return (
    <AbsoluteFill style={{background: '#F3F2EE'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id="hand" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed} result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale={7 * jit} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" seed={seed + 4} result="s" />
          <feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.45" result="sa" />
          <feComposite in="d" in2="sa" operator="in" result="ink" />
          <feGaussianBlur in="ink" stdDeviation="0.6" />
        </filter>
      </svg>
      <AbsoluteFill style={{backgroundImage: PAPER, backgroundSize: '600px 600px', opacity: 0.55, mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{backgroundImage: FINE, backgroundSize: '300px 300px'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%, rgba(60,55,50,0.10) 100%)'}} />
      <div style={{position: 'absolute', left: 30, right: 30, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, filter: 'url(#hand)', mixBlendMode: 'multiply'}}>
        {lines.map((l, i) => {
          const col = INK[l.c ?? 'k'], acc = INK[l.acc ?? 'r']; let on = false;
          return <div key={i} style={{display: 'flex', alignItems: 'flex-end', whiteSpace: 'pre', transform: `translateX(${l.dx ?? 0}px) rotate(${l.rot ?? 0}deg)`}}>
            {[...l.text].map((ch, j) => {
              if (ch === '{') { on = true; return null; } if (ch === '}') { on = false; return null; }
              n++; const c = on ? acc : col, z = (l.size ?? 170) * F.sc * (1 + (rnd(n) - 0.5) * 0.14 * jit);
              if (ch === ' ') return <span key={j} style={{width: z * (0.28 + rnd(n + 9) * 0.12)}} />;
              return <span key={j} style={{display: 'inline-block', fontFamily: F.f, fontWeight: F.w, fontSize: z, lineHeight: 1, color: c, WebkitTextStroke: `${F.st}px ${c}`,
                transform: `translateY(${(rnd(n + 3) - 0.5) * 16 * jit}px) rotate(${(rnd(n + 5) - 0.5) * 9 * jit}deg)`, marginRight: (rnd(n + 7) - 0.3) * 8 * jit, opacity: 0.86 + rnd(n + 11) * 0.14}}>{ch}</span>;
            })}
          </div>; })}
      </div>
    </AbsoluteFill>
  );
};
