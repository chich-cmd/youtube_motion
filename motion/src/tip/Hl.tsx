import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../theme';
import {DISPLAY} from '../fonts';
import '../fonts';

/** Chunk-reading scene: each sentence chunk gets a highlighter sweep paced to the narration, with its Korean gloss. Three looks. */
export type HlChunk = {s: number; d: number; text: string; gloss: string; c?: string};
export type HlProps = {look: 'A' | 'B' | 'C'; top: string; topStyle?: {bg: string; c: string; key: string}; label: string; chunks: HlChunk[]; lines: {s: number; e: number; text: string}[]; audio?: string; focus?: {s: number; e: number; i: number}[]; emojis?: {s: number; name: string; x: number; y: number; size?: number; rot?: number}[]};
const BLUE = '#2352E8';
const HL = ['rgba(255,226,0,0.55)', 'rgba(120,200,255,0.55)', 'rgba(255,150,190,0.5)', 'rgba(140,230,150,0.55)'];
const rows = (t: string, key: string) => t.split('\n').map((r, i) => (
  <div key={i}>{r.split(/(\{[^}]+\})/).filter(Boolean).map((p, j) => p.startsWith('{') ? <span key={j} style={{color: key}}>{p.slice(1, -1)}</span> : <React.Fragment key={j}>{p}</React.Fragment>)}</div>));
const em = (s: string) => [...s.replace(/[{}]/g, '')].reduce((a, c) => a + (/[ -~]/.test(c) ? 0.55 : 1), 0);

export const Hl: React.FC<HlProps> = ({look, top, topStyle = {bg: '#000', c: '#16FEE8', key: '#EBFF0D'}, label, chunks, lines, audio, emojis = [], focus = []}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const sweep = (c: HlChunk) => interpolate(t, [c.s, c.s + c.d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pop = (s: number) => spring({frame: f - Math.round(s * fps), fps, config: {damping: 15, stiffness: 170}});
  const l = lines.find((x) => t >= x.s && t < x.e);
  const serif = 'Georgia, "Times New Roman", serif';
  const bg: React.CSSProperties = look === 'C'
    ? {background: '#FFFDF6', backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 66px, #E3EAF4 66px 68px)'}
    : {background: '#fff', backgroundImage: 'linear-gradient(rgba(40,60,100,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(40,60,100,0.055) 2px, transparent 2px)', backgroundSize: '60px 60px'};
  const mark = (c: HlChunk, i: number, h: string): React.CSSProperties => ({
    backgroundImage: `linear-gradient(${c.c ?? HL[i % HL.length]}, ${c.c ?? HL[i % HL.length]})`, backgroundRepeat: 'no-repeat',
    backgroundSize: `${sweep(c) * 100}% ${h}`, backgroundPosition: '0 85%', padding: '0 6px', borderRadius: look === 'C' ? 2 : 6, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'});
  return (
    <AbsoluteFill style={{...bg, fontFamily: FONT}}>
      {audio ? <Audio src={staticFile(audio)} /> : null}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 300, background: topStyle.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 30,
        textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 88, lineHeight: 1.2, color: topStyle.c}}><div>{rows(top, topStyle.key)}</div></div>
      <div style={{position: 'absolute', top: 350, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#fff', border: '3px solid #DDE2EC', borderRadius: 18, padding: '10px 40px', fontWeight: 900, fontSize: 52, color: BLUE}}>{label}</div></div>

      {look === 'A' ? (
        // A: sentence card, glosses as small blue tags under each chunk
        <div style={{position: 'absolute', top: 500, left: 60, right: 60, background: '#fff', border: '3px solid #DDE2EC', borderRadius: 24, padding: '40px 36px 30px',
          display: 'flex', flexWrap: 'wrap', columnGap: 18, rowGap: 26}}>
          {chunks.map((c, i) => {
            const kg = pop(c.s + c.d * 0.6);
            const fo = focus.find((q) => q.i === i && t >= q.s - 0.3 && t < q.e + 0.3);
            const a = fo ? Math.min(1, (t - fo.s + 0.3) / 0.3, (fo.e + 0.3 - t) / 0.3) : 0;
            return <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative', zIndex: a > 0 ? 10 : 'auto',
              background: a > 0 ? '#fff' : 'transparent', borderRadius: 14, padding: a > 0 ? '6px 10px' : 0, margin: a > 0 ? '-6px -10px' : 0,
              boxShadow: a > 0 ? `0 0 0 3000px rgba(10,14,30,${0.55 * a})` : 'none', transform: `scale(${1 + 0.14 * a})`, transformOrigin: '50% 50%'}}>
              <span style={{fontFamily: serif, fontSize: 54, color: '#111', lineHeight: 1.35, ...mark(c, i, '72%')}}>{c.text}</span>
              <span style={{marginTop: 8, marginLeft: 4, fontWeight: 800, fontSize: 34, color: BLUE, opacity: t >= c.s + c.d * 0.6 ? Math.min(1, kg * 1.4) : 0, transform: `translateY(${(1 - kg) * 10}px)`}}>{c.gloss}</span>
            </div>;
          })}
        </div>
      ) : null}

      {look === 'B' ? (
        // B: one chunk per line, gloss to the right with a flowing arrow
        <div style={{position: 'absolute', top: 500, left: 70, right: 50, display: 'flex', flexDirection: 'column', gap: 34}}>
          {chunks.map((c, i) => {
            const on = t >= c.s, kg = pop(c.s + c.d * 0.6);
            return <div key={i} style={{opacity: on ? 1 : 0.28}}>
              <span style={{fontFamily: serif, fontSize: 58, color: '#111', ...mark(c, i, '70%')}}>{c.text}</span>
              <div style={{marginTop: 6, fontWeight: 900, fontSize: 42, color: '#111', opacity: t >= c.s + c.d * 0.6 ? Math.min(1, kg * 1.4) : 0}}>
                <span style={{color: BLUE}}>→ </span>{c.gloss}</div>
            </div>;
          })}
        </div>
      ) : null}

      {look === 'C' ? (
        // C: lined note, handwritten glosses above chunks, rougher marker
        <div style={{position: 'absolute', top: 560, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', columnGap: 22, rowGap: 30}}>
          {chunks.map((c, i) => {
            const p = interpolate(t, [c.s + c.d * 0.5, c.s + c.d * 0.5 + 0.5], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
              <span style={{fontFamily: DISPLAY.hand, fontSize: 54, color: ['#E0473E', BLUE][i % 2], whiteSpace: 'nowrap', clipPath: `inset(-10px ${100 - p}% -10px -10px)`, transform: 'rotate(-2deg)', marginBottom: 2}}>{c.gloss}</span>
              <span style={{fontFamily: serif, fontSize: 56, color: '#111', ...mark(c, i, '60%'), transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)`}}>{c.text}</span>
            </div>;
          })}
        </div>
      ) : null}

      {emojis.filter((m) => t >= m.s).map((m, i) => {
        const k = pop(m.s), z = m.size ?? 140, bob = Math.sin((t - m.s) * 3) * 6;
        return <Img key={i} src={staticFile(`emoji/${m.name}.png`)} style={{zIndex: 20, position: 'absolute', left: m.x - z / 2, top: m.y - z / 2 + bob, width: z, height: z, transform: `scale(${Math.min(1.15, k * 1.15)}) rotate(${m.rot ?? 0}deg)`}} />;
      })}
      {l ? <div style={{position: 'absolute', left: 0, right: 0, top: 1470, display: 'flex', justifyContent: 'center', zIndex: 20}}>
        <div style={{background: '#111', color: '#fff', fontWeight: 800, fontSize: Math.min(62, 930 / em(l.text)), padding: '14px 34px', whiteSpace: 'nowrap', letterSpacing: -1}}>{rows(l.text, '#FFD84D')}</div></div> : null}
      <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 52, color: BLUE}}>누보영어</div>
    </AbsoluteFill>
  );
};
