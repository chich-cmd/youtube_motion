import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {DISPLAY} from '../fonts';
import '../fonts';

/** Handwriting reel: iPad writing video on top (paper bg), PDF page crops below at matching moments, final page flip + badge. */
type Shot = {s: number; img: string; box: number[]};
export type WrProps = {video: string; bg: string; vcrop: number[]; vy: number; shots: Shot[]; flip?: {s: number; pages: string[]; gap: number; badge?: {s: number; text: string}}; area: number[]; end?: number; centers?: number[][]};
const PW = 1241, PH = 1754, cl = (x: number) => Math.max(0, Math.min(1, x));
export const Wr: React.FC<WrProps> = ({video, bg, vcrop, vy, shots, flip, area, end = 999, centers = []}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig(), t = f / fps;
  const [ax, ay, aw, ah] = area;
  const sp = (s: number) => spring({frame: f - Math.round(s * fps), fps, config: {damping: 16, stiffness: 140}});
  const [sx, sy, K, ch] = vcrop;
  const cur = [...shots].reverse().find((x) => t >= x.s);
  const inFlip = flip && t >= flip.s;
  return <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    {(() => {
      const c = [...centers].reverse().find((x) => t >= x[0]) ?? [0, 540, 633];
      const m = cl((t - end) / 0.5), e2 = m * m * (3 - 2 * m), KK = K + (vcrop[4] ?? K) * 0 + ((vcrop[4] ?? K) - K) * e2, Y = (vy + ch / 2) * (1 - e2) + 940 * e2;
      return <div style={{position: 'absolute', left: 540 - c[1] * KK, top: Y - c[2] * KK, width: 1080 * KK, height: 1266 * KK,
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent), linear-gradient(transparent, #000 6%, #000 94%, transparent)', WebkitMaskComposite: 'source-in'}}>
        <OffthreadVideo src={staticFile(video)} style={{width: '100%', height: '100%', display: 'block'}} />
      </div>; })()}
    {shots.map((x, i) => {
      const nx = i < shots.length - 1 ? shots[i + 1].s : (flip ? flip.s : end);
      if (t < x.s || t > nx + 0.5) return null;
      const k = sp(x.s), out = cl((t - nx) / 0.3);
      const [x0, y0, x1, y1] = x.box, bw = x1 - x0, bh = y1 - y0, sc = Math.min(aw / bw, ah / bh);
      const w = bw * sc, h = bh * sc;
      return <div key={i} style={{position: 'absolute', left: ax + (aw - w) / 2, top: ay + (ah - h) / 2, width: w, height: h, overflow: 'hidden', borderRadius: 18, background: '#fff',
        border: '2px solid #E3E0DA', boxShadow: '0 18px 40px rgba(60,50,30,0.16)', opacity: Math.min(1, k * 1.5) * (1 - out), transform: `translateY(${(1 - k) * 80 - out * 40}px) scale(${0.94 + 0.06 * k})`, zIndex: i}}>
        <Img src={staticFile(x.img)} style={{position: 'absolute', left: -x0 * sc, top: -y0 * sc, width: PW * sc, height: PH * sc}} />
      </div>; })}
    {inFlip ? (() => {
      const n = flip!.pages.length, H = ah - 60, W = Math.round(H * PW / PH), k = sp(flip!.s), kb = flip!.badge && t >= flip!.badge.s ? sp(flip!.badge.s) : 0;
      return <div style={{position: 'absolute', left: ax + (aw - W) / 2, top: ay + 20, width: W, height: H, opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 100}px) rotate(${-4 * (1 - k)}deg)`}}>
        {[3, 2, 1].map((d) => <div key={d} style={{position: 'absolute', inset: 0, transform: `translate(${d * 8}px, ${d * 8}px)`, background: '#fff', borderRadius: 10, border: '2px solid #E3E0DA', boxShadow: d === 3 ? '0 22px 44px rgba(60,50,30,0.22)' : 'none'}} />)}
        {flip!.pages.map((_, i) => i).reverse().map((i) => {
          const ft = flip!.s + 0.5 + i * flip!.gap, p = i < n - 1 ? cl((t - ft) / 0.3) : 0;
          if (p >= 1) return null;
          return <div key={i} style={{position: 'absolute', inset: 0, transformOrigin: '0% 50%', transform: `perspective(2400px) rotateY(${-175 * p * p}deg)`, backfaceVisibility: 'hidden', borderRadius: 10, overflow: 'hidden', border: '2px solid #E3E0DA'}}>
            <Img src={staticFile(flip!.pages[i])} style={{width: W, height: H, display: 'block'}} />
          </div>; })}
        <div style={{position: 'absolute', right: -40, top: -30, background: '#2352E8', color: '#fff', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 46, borderRadius: 999, padding: '8px 26px', transform: 'rotate(8deg)'}}>{`PDF ${n}p`}</div>
        {kb ? <div style={{position: 'absolute', left: '50%', bottom: -50, background: '#E0473E', color: '#fff', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 60, borderRadius: 20, padding: '12px 34px', whiteSpace: 'nowrap', letterSpacing: 2,
          transform: `translateX(-50%) rotate(-3deg) scale(${2 - kb})`, opacity: kb}}>{flip!.badge!.text}</div> : null}
      </div>; })() : null}
  </AbsoluteFill>;
};
