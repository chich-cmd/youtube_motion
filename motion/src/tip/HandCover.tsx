import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISPLAY} from '../fonts';

/** Handwritten cover on watercolour paper: marker-style lines, black / red / blue ink, {word} = accent colour of that line. */
export type HandLine = {text: string; c?: 'k' | 'r' | 'b'; size?: number; rot?: number; acc?: 'k' | 'r' | 'b'};
const INK = {k: '#1C1C1E', r: '#E0302F', b: '#2340D8'};
const PAPER = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="5" seed="7"/><feDiffuseLighting lighting-color="#fff" surfaceScale="1.6"><feDistantLight azimuth="45" elevation="62"/></feDiffuseLighting></filter><rect width="600" height="600" filter="url(#n)"/></svg>')}")`;
const FINE = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.38  0 0 0 0 0.35  0 0 0 0.10 0"/></filter><rect width="300" height="300" filter="url(#g)"/></svg>')}")`;

export const HandCover: React.FC<{lines: HandLine[]; top?: number}> = ({lines, top = 600}) => (
  <AbsoluteFill style={{background: '#F3F2EE'}}>
    <AbsoluteFill style={{backgroundImage: PAPER, backgroundSize: '600px 600px', opacity: 0.55, mixBlendMode: 'multiply'}} />
    <AbsoluteFill style={{backgroundImage: FINE, backgroundSize: '300px 300px'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%, rgba(60,55,50,0.10) 100%)'}} />
    <div style={{position: 'absolute', left: 40, right: 40, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
      {lines.map((l, i) => {
        const col = INK[l.c ?? 'k'], acc = INK[l.acc ?? 'r'];
        return <div key={i} style={{fontFamily: DISPLAY.hand, fontSize: l.size ?? 170, lineHeight: 1, letterSpacing: 6, whiteSpace: 'nowrap', transform: `rotate(${l.rot ?? 0}deg)`}}>
          {l.text.split(/(\{[^}]+\})/).filter(Boolean).map((p, j) => { const c = p.startsWith('{') ? acc : col;
            return <span key={j} style={{color: c, WebkitTextStroke: `3px ${c}`, opacity: 0.94}}>{p.startsWith('{') ? p.slice(1, -1) : p}</span>; })}
        </div>; })}
    </div>
  </AbsoluteFill>
);
