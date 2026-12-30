import React from 'react';
import {AbsoluteFill, Audio, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../theme';
import {DISPLAY} from '../fonts';
import '../fonts';
import {Mm} from './Mm';

/** Explainer-board reel: plain light background, STEP header, flat diagrams (circles / vs), serif example cards with labelled boxes, book photos, black caption box. */
export type GrTheme = {main: string; mainBg: string; sub: string; subBg: string; paper: string; grid?: boolean};  // grid on unless false
const DEF: GrTheme = {main: '#2352E8', mainBg: '#E3EBFF', sub: '#E0473E', subBg: '#FDE7E5', paper: '#FFFFFF'};
type C = 'red' | 'blue' | 'gray';
// paper grain: fractal noise tile
const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.09 0"/></filter><rect width="400" height="400" filter="url(#n)"/></svg>')}")`;
export type GrEl =
  | {s: number; e?: number; k: 'circle'; x: number; y: number; r: number; text: string; c: C; sign?: '+' | '-'; spot?: [number, number]}
  | {s: number; e?: number; k: 'text'; x: number; y: number; text: string; size?: number; color?: string; center?: boolean}
  | {s: number; e?: number; k: 'card'; x: number; y: number; w: number; text: string; size?: number; marks?: {s: number; text: string; label: string; c: C}[]}
  | {s: number; e?: number; k: 'img'; x: number; y: number; w: number; src: string; cap?: string; rad?: number}
  | {s: number; e?: number; k: 'arrow'; x: number; y: number; w: number}
  | {s: number; e?: number; k: 'follow'; y: number; tap: number; avatar: string; name: string; sub: string}
  | {s: number; e?: number; k: 'igshot'; y: number; img?: string; w?: number; avatar?: string; txt?: any}
  | {s: number; e?: number; k: 'igprof'; y: number; avatar: string; name: string; stats: {v: string; l: string}[]; title: string; bio: string}
  | {s: number; e?: number; k: 'point'; x: number; y: number; label?: string; v?: 'arrow' | 'curve' | 'ring' | 'tap' | 'line'}
  | {s: number; e?: number; k: 'igcard'; y: number; avatar: string; name: string; bio: string; stats: [string, string][]}
  | {s: number; e?: number; k: 'hlcard'; y: number; chunks: {s: number; d: number; text: string; gloss: string}[]}
  | {s: number; e?: number; k: 'focus'; y: number; text: string; sub?: string; rows: {s: number; mark: 'x' | 'o' | 'arrow'; text: string}[]}
  | {s: number; e?: number; k: 'pat'; y: number; items: {s: number; text: string}[]; mean: string; ms: number}
  | {s: number; e?: number; k: 'hltext'; y: number; size: number; lines: {s: number; d: number; text: string; emoji?: string; es?: number}[]}
  | {s: number; e?: number; k: 'tip'; y: number; text: string}
  | {s: number; e?: number; k: 'emoji'; x: number; y: number; size?: number; name: string; rot?: number}
  | {s: number; e?: number; k: 'psg'; y: number; w: number; src: string; crop: [number, number, number, number]; dim?: number;
      focus?: {s: number; e?: number; r: number[][]}[]; dimAll?: boolean; hls?: {s: number; d: number; r: number[][]; c?: string; keep?: boolean}[];
      boxes?: {s: number; e?: number; r: number[]; c?: string}[]; marks?: {s: number; kind: 'ring' | 'x'; r: number[]; c?: string}[];
      notes?: {s: number; e?: number; y: number; text: string; tag?: string; tc?: string}[]}
  | {s: number; e?: number; k: 'sent'; y: number; label?: string; from?: [number, number]; text: string; size?: number; hls?: {s: number; d: number; c?: string}[]; ul?: number;
      badge?: {s: number; text: string; strong?: boolean}; gloss?: {s: number; text: string}[]; box?: {s: number; e?: number; i: number}}
  | {s: number; e?: number; k: 'chips'; y: number; items: {s: number; text: string; strong?: boolean}[]}
  | {s: number; e?: number; k: 'opts'; y: number; items: string[]; ring?: {s: number; i: number}; x?: {s: number; i: number}; hl?: {s: number; d: number; i: number}}
  | {s: number; e?: number; k: 'bars'; y: number; items: {s: number; label: string; strong?: boolean; but?: boolean}[]}
  | {s: number; e?: number; k: 'tick'; x: number; y: number; size: number; type: 'x' | 'check'; c?: C}
  | {s: number; e?: number; k: `m_${string}`; y: number; [x: string]: any};
export type GrProps = {theme?: GrTheme; top: string; step?: string; head: string; heads?: {s: number; step?: string; head: string}[]; audio?: string; zooms?: {s: number; e: number; z: number; x: number; y: number}[]; els: GrEl[]; lines: {s: number; e: number; text: string}[]; capTop?: number; stageY?: number; dimOld?: boolean; capLs?: number};
const rows = (t: string, key: string) => t.split('\n').map((r, i) => (
  <div key={i}>{r.split(/(\{[^}]+\})/).filter(Boolean).map((p, j) => p.startsWith('{') ? <span key={j} style={{color: key}}>{p.slice(1, -1)}</span> : <React.Fragment key={j}>{p}</React.Fragment>)}</div>));
const em = (s: string) => [...s.replace(/[{}]/g, '')].reduce((a, c) => a + (/[ -~]/.test(c) ? 0.55 : 1), 0);

const cl01 = (x: number) => Math.max(0, Math.min(1, x));
export const Gr: React.FC<GrProps> = ({theme = DEF, top, step: step0, head: head0, heads, audio, zooms = [], els, lines, capTop = 1470, stageY = 60, dimOld = false, capLs}) => {
  const BLUE = theme.main;
  const PAL = {red: {bd: theme.sub, bg: theme.subBg, ink: theme.sub}, blue: {bd: theme.main, bg: theme.mainBg, ink: theme.main}, gray: {bd: '#9AA3B5', bg: '#F1F3F7', ink: '#4A5468'}};
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const pop = (s: number) => spring({frame: f - Math.round(s * fps), fps, config: {damping: 15, stiffness: 170}});
  const popS = (s: number) => spring({frame: f - Math.round(s * fps), fps, config: {damping: 20, stiffness: 90}});
  const l = lines.find((x) => t >= x.s && t < x.e);
  // eye-flow: only the newest element stays at full strength; earlier ones step back
  const ANCHOR = ['psg', 'sent', 'chips', 'opts', 'bars', 'hlcard', 'pat', 'follow', 'igprof', 'igshot', 'focus', 'igcard', 'hltext', 'arrow'];
  const isA = (e: GrEl) => ANCHOR.includes(e.k) || e.k.startsWith('m_');
  const vis = els.filter((e) => t >= e.s && (e.e === undefined || t < e.e) && !isA(e));
  const latest = vis.length ? Math.max(...vis.map((e) => e.s)) : 0;
  const dimOf = (e: GrEl) => (!dimOld || isA(e) || e.s >= latest - 0.2 || e.k === 'tick') ? 1 : 1 - 0.6 * Math.min(1, (t - latest) / 0.3);
  const hd = heads ? [...heads].reverse().find((x) => t >= x.s) : undefined;
  const step = hd ? hd.step : step0, head = hd ? hd.head : head0;
  const kh = hd ? pop(hd.s) : 1;
  return (
    <AbsoluteFill style={{background: theme.paper, fontFamily: FONT}}>
      {audio ? <Audio src={staticFile(audio)} /> : null}
      {theme.grid !== false ? <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(40,60,100,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(40,60,100,0.055) 2px, transparent 2px)', backgroundSize: '60px 60px'}} /> : null}
      {/* top band: black with mint title, yellow key word */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 300, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 30,
        textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 86, fontWeight: 800, lineHeight: 1.2, color: '#16FEE8', letterSpacing: -1}}><div>{rows(top, '#EBFF0D')}</div></div>
      {step && (/^[1-3]$/.test(step) || step.startsWith('#')) ? (
        // chapter box: only the current chapter (next ones stay a surprise)
        <div style={{position: 'absolute', top: 345, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, kh * 1.5), transform: `scale(${0.8 + 0.2 * kh})`}}>
          <div style={{display: 'flex', gap: 54, background: '#fff', border: '3px solid #DDE2EC', borderRadius: 18, padding: '14px 46px'}}>
            <div style={{fontWeight: 900, fontSize: 60, letterSpacing: -1, color: BLUE}}>{step.startsWith('#') ? step.slice(1) : `${step}. ${['문법', '해석', '단어'][Number(step) - 1]}`}</div>
          </div>
        </div>
      ) : (
        <div style={{position: 'absolute', top: 345, left: 70, right: 70, opacity: Math.min(1, kh * 1.5), translate: `${(1 - kh) * -40}px 0`, display: 'flex', alignItems: 'center', gap: 22}}>
        {step ? <div style={{background: BLUE, color: '#fff', fontWeight: 900, fontSize: 52, padding: '6px 22px', borderRadius: 10, whiteSpace: 'nowrap'}}>{step}</div> : null}
        <div style={{fontWeight: 900, fontSize: Math.min(68, (step ? 700 : 940) / em(head)), color: '#111', letterSpacing: -1.5, whiteSpace: 'nowrap'}}>{rows(head, BLUE)}</div>
      </div>
      )}
      {(() => null)()}<div style={{position: 'absolute', inset: 0, transformOrigin: `${(zooms.find((q) => t >= q.s - 0.4 && t < q.e + 0.4) ?? {x: 540}).x}px ${(zooms.find((q) => t >= q.s - 0.4 && t < q.e + 0.4) ?? {y: 900}).y}px`, transform: `translateY(${stageY}px) scale(${(() => { const q = zooms.find((z) => t >= z.s - 0.4 && t < z.e + 0.4); if (!q) return 1; const a = Math.min(1, (t - q.s + 0.4) / 0.4, (q.e + 0.4 - t) / 0.4); return 1 + (q.z - 1) * a; })()})`}}>{els.filter((e) => t >= e.s && (e.e === undefined || t < e.e)).map((e, i) => {
        const k = (e as any).instant ? 1 : pop(e.s);
        const o = Math.min(1, k * 1.4) * dimOf(e);
        if (e.k.startsWith('m_')) return <Mm key={i} e={e} t={t} pop={pop} BLUE={BLUE} RED={theme.sub} />;
        if (e.k === 'sent') {
          // one exam sentence re-typeset big: label + strength stamp, highlighter sweeps on [segments], gloss line
          const kin = popS(e.s), out = e.e != null ? Math.min(1, Math.max(0, (t - (e.e - 0.3)) / 0.3)) : 0;
          const parts = e.text.split(/(\[[^\]]+\])/).filter(Boolean); let si = -1;
          const kb = e.badge && t >= e.badge.s ? pop(e.badge.s) : 0, gl = (e.gloss ?? []).filter((g) => t >= g.s).pop(), kg = gl ? pop(gl.s) : 0;
          // pop-up: grows out of the sentence's spot in the passage (from = [x, y] on screen) and settles at its card position
          const fx = e.from ? (e.from[0] - 540) * (1 - kin) : 0, fy = e.from ? (e.from[1] - e.y) * (1 - kin) : (1 - kin) * 50;
          return <div key={i} style={{position: 'absolute', left: 50, right: 50, top: e.y, zIndex: 5, opacity: Math.min(1, kin * 2.2) * (1 - out), transformOrigin: '50% 0',
            transform: `translate(${fx}px, ${fy - out * 30}px) scale(${(e.from ? 0.3 + 0.7 * kin : 1) * (1 - out * 0.06)})`}}>
            <div style={{position: 'relative', background: '#fff', border: '3px solid #DDE2EC', borderRadius: 24, padding: '30px 36px 34px', boxShadow: '0 24px 60px rgba(20,30,60,0.28)'}}>
              {e.label ? <div style={{display: 'inline-block', background: '#111', color: '#fff', fontWeight: 900, fontSize: 34, padding: '6px 18px', borderRadius: 10, marginBottom: 18}}>{e.label}</div> : null}
              {e.badge && t >= e.badge.s ? <div style={{position: 'absolute', right: 26, top: 18, width: 112, height: 112, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
                background: e.badge.strong ? BLUE : '#fff', border: `6px solid ${e.badge.strong ? BLUE : '#9AA3B5'}`, color: e.badge.strong ? '#fff' : '#7A8499', fontWeight: 900, fontSize: 30, lineHeight: 1.1,
                transform: `rotate(${-12 + 4 * kb}deg) scale(${Math.min(1.15, 0.4 + kb * 0.75)})`, opacity: Math.min(1, kb * 2)}}>{e.badge.text.split('\n').map((x, j) => <div key={j} style={{fontSize: j ? 24 : 40}}>{x}</div>)}</div> : null}
              <div style={{fontFamily: 'Georgia, "Times New Roman", serif', fontSize: e.size ?? 50, lineHeight: 1.55, color: '#1A1A1A', paddingRight: e.badge ? 130 : 0}}>
                {parts.map((pt, j) => {
                  if (!pt.startsWith('[')) return <React.Fragment key={j}>{pt}</React.Fragment>;
                  si++; const h = e.hls?.[si]; const p = h ? Math.max(0, Math.min(1, (t - h.s) / h.d)) : 0; const c = h?.c ?? 'rgba(255,222,0,0.6)';
                  const bx = e.box && e.box.i === si && t >= e.box.s && (e.box.e == null || t < e.box.e);
                  return <span key={j} style={{backgroundImage: `linear-gradient(${c}, ${c})`, backgroundRepeat: 'no-repeat', backgroundSize: `${p * 100}% 72%`, backgroundPosition: '0 80%',
                    boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', padding: '0 4px', borderRadius: 6, textDecoration: e.ul === si ? 'underline' : 'none', textUnderlineOffset: 8,
                    outline: bx ? `5px solid ${PAL.red.bd}` : 'none', outlineOffset: 4}}>{pt.slice(1, -1)}</span>;
                })}
              </div>
              {gl ? <div style={{marginTop: 20, paddingTop: 18, borderTop: '3px dashed #DDE2EC', fontWeight: 900, fontSize: 44, color: '#111', letterSpacing: -1,
                opacity: Math.min(1, kg * 1.5), transform: `translateY(${(1 - kg) * 14}px)`}}>{rows(gl.text, BLUE)}</div> : null}
            </div></div>;
        }
        if (e.k === 'chips') {
          // trail of sentences already read: main = strong blue pill, restatements = faint '=' pills
          return <div key={i} style={{position: 'absolute', left: 60, right: 60, top: e.y, display: 'flex', flexDirection: 'column', gap: 12}}>
            {e.items.filter((c) => t >= c.s).map((c, j) => { const kc = pop(c.s);
              return <div key={j} style={{alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 12, opacity: Math.min(1, kc * 1.5), transform: `translateY(${(1 - kc) * 30}px) scale(${0.85 + 0.15 * kc})`, transformOrigin: '0 50%',
                background: c.strong ? BLUE : '#EEF1F6', color: c.strong ? '#fff' : '#7A8499', borderRadius: 999, padding: '10px 26px', fontWeight: 900, fontSize: c.strong ? 40 : 34, whiteSpace: 'nowrap'}}>
                <span style={{opacity: 0.85}}>{c.strong ? '메인' : '='}</span><span>{c.text}</span></div>; })}
          </div>;
        }
        if (e.k === 'opts') {
          // answer choices re-typeset big: ring on the answer, strike on the trap, highlighter on the answer text
          const ks = Math.min(1, k * 1.4);
          return <div key={i} style={{position: 'absolute', left: 60, right: 60, top: e.y, opacity: ks, background: '#fff', border: '3px solid #DDE2EC', borderRadius: 24, padding: '26px 30px', display: 'flex', flexDirection: 'column', gap: 16}}>
            {e.items.map((it, j) => { const ring = e.ring && e.ring.i === j && t >= e.ring.s ? Math.min(1, (t - e.ring.s) / 0.35) : 0;
              const xx = e.x && e.x.i === j && t >= e.x.s ? Math.min(1, (t - e.x.s) / 0.35) : 0; const hp = e.hl && e.hl.i === j ? Math.max(0, Math.min(1, (t - e.hl.s) / e.hl.d)) : 0;
              return <div key={j} style={{display: 'flex', alignItems: 'center', gap: 16, position: 'relative', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 45, color: xx ? '#9AA3B5' : '#1A1A1A'}}>
                <div style={{position: 'relative', width: 54, height: 54, flexShrink: 0, borderRadius: '50%', border: `3px solid ${xx ? '#C5CBD6' : '#111'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 32}}>{j + 1}
                  {ring ? <svg style={{position: 'absolute', left: -14, top: -10, overflow: 'visible'}} width={82} height={74}><ellipse cx={41} cy={37} rx={40} ry={34} fill="none" stroke={BLUE} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} /></svg> : null}</div>
                <span style={{position: 'relative', backgroundImage: 'linear-gradient(rgba(255,222,0,0.6), rgba(255,222,0,0.6))', backgroundRepeat: 'no-repeat', backgroundSize: `${hp * 100}% 70%`, backgroundPosition: '0 80%', padding: '0 4px'}}>{it}
                  {xx ? <span style={{position: 'absolute', left: -4, top: '52%', height: 7, width: `${xx * 104}%`, background: PAL.red.bd, borderRadius: 4}} /> : null}</span></div>; })}
          </div>;
        }
        if (e.k === 'psg') {
          // exam capture: dim everything except the sentence being read, highlighter sweeps, boxes, marks, notes
          const [cx0, cy0, cx1, cy1] = e.crop, sc = e.w / (cx1 - cx0), H = (cy1 - cy0) * sc, X = (1080 - e.w) / 2;
          const fo = (e.focus ?? []).filter((q) => t >= q.s && (q.e == null || t < q.e)).pop();
          const fa = e.dimAll ? 1 : fo ? Math.min(1, (t - fo.s) / 0.35) : 0;
          const C = (e as any).collapse, p1 = C ? cl01((t - C.s) / 0.35) : 0, cp = C ? 1 - Math.pow(1 - cl01((t - C.s - 0.35) / 0.6), 3) : 0, sh = C ? (C.y1 - C.y0) * sc * cp : 0, zm = 1 + (C?.z ?? 0.12) * p1;
          const R = (r: number[]) => ({left: (r[0] - cx0) * sc, top: (r[1] - cy0) * sc - (C && r[1] >= C.y1 ? sh : 0), width: (r[2] - r[0]) * sc, height: (r[3] - r[1]) * sc});
          const img = (r: number[], key: string | number) => <div key={key} style={{position: 'absolute', ...R(r), overflow: 'hidden', mixBlendMode: 'multiply'}}>
            <Img src={staticFile(e.src)} style={{position: 'absolute', left: -(r[0]) * sc, top: -(r[1]) * sc, width: undefined, height: undefined, transformOrigin: '0 0', transform: `scale(${sc})`}} /></div>;
          return <div key={i} style={{position: 'absolute', left: X, top: e.y, width: e.w, height: H - sh, opacity: Math.min(1, k * 1.4), background: '#fff', borderRadius: 18, boxShadow: '0 10px 40px rgba(20,30,60,0.10)', outline: '3px solid #E4E8F0', outlineOffset: 14}}>
            <div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: 1 - (1 - (e.dim ?? 0.22)) * fa}}>
              {C ? <>
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: (C.y0 - cy0) * sc, overflow: 'hidden'}}><Img src={staticFile(e.src)} style={{position: 'absolute', left: -cx0 * sc, top: -cy0 * sc, transformOrigin: '0 0', transform: `scale(${sc})`}} /></div>
                <div style={{position: 'absolute', left: 0, right: 0, top: (C.y0 - cy0) * sc, height: (C.y1 - C.y0) * sc * (1 - cp), overflow: 'hidden', opacity: 1 - cp}}><Img src={staticFile(e.src)} style={{position: 'absolute', left: -cx0 * sc, top: -C.y0 * sc, transformOrigin: '0 0', transform: `scale(${sc})`}} /></div>
              </> : <Img src={staticFile(e.src)} style={{position: 'absolute', left: -cx0 * sc, top: -cy0 * sc, transformOrigin: '0 0', transform: `scale(${sc})`}} />}</div>
            {C ? <>
                <div style={{position: 'absolute', left: 0, right: 0, top: (C.y1 - cy0) * sc - sh, height: (cy1 - C.y1) * sc, overflow: 'visible', zIndex: 5, background: '#fff', borderRadius: 12, opacity: Math.max(p1, 1 - (1 - (e.dim ?? 0.22)) * fa), transform: `scale(${zm})`, transformOrigin: '50% 50%',
                  boxShadow: `0 14px 40px rgba(20,30,60,${0.28 * p1})`, outline: `4px dashed rgba(224,71,62,${p1})`, outlineOffset: 6}}>
                  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 12}}><Img src={staticFile(e.src)} style={{position: 'absolute', left: -cx0 * sc, top: -C.y1 * sc, transformOrigin: '0 0', transform: `scale(${sc})`}} /></div>
                  {(e.marks ?? []).filter((q) => t >= q.s && q.r[1] >= C.y1).map((q, j) => { const km = Math.min(1, (t - q.s) / 0.35), c = q.c ?? BLUE, rr = {left: (q.r[0] - cx0) * sc, top: (q.r[1] - C.y1) * sc, width: (q.r[2] - q.r[0]) * sc, height: (q.r[3] - q.r[1]) * sc};
                    return <svg key={`cm${j}`} style={{position: 'absolute', left: rr.left - 30, top: rr.top - 22, overflow: 'visible'}} width={rr.width + 60} height={rr.height + 44}>
                      <ellipse cx={(rr.width + 60) / 2} cy={(rr.height + 44) / 2} rx={(rr.width + 50) / 2} ry={(rr.height + 34) / 2} fill="none" stroke={c} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - km} strokeLinecap="round" /></svg>; })}
                </div>
            </> : null}
            {(e.hls ?? []).filter((h) => t >= h.s).map((h, j) => {
              const p = Math.min(1, (t - h.s) / Math.max(0.05, h.d)), tot = h.r.reduce((a, r) => a + r[2] - r[0], 0);
              let acc = 0;
              return h.r.map((r, m) => { const w0 = r[2] - r[0], f0 = Math.max(0, Math.min(1, (p * tot - acc) / w0)); acc += w0;
                const q = R([r[0] - 6, r[1] + 4, r[2] + 6, r[3] + 8]);
                return <div key={`h${j}-${m}`} style={{position: 'absolute', ...q, width: q.width * f0, background: h.c ?? 'rgba(255,222,0,0.55)', borderRadius: 4}} />; });
            })}
            {fo ? fo.r.map((r, j) => img([r[0] - 4, r[1] - 6, r[2] + 4, r[3] + 8], `f${j}`)) : null}
            {(e.hls ?? []).filter((h) => t >= h.s && h.keep).map((h, j) => h.r.map((r, m) => img([r[0] - 4, r[1] - 6, r[2] + 4, r[3] + 8], `k${j}-${m}`)))}
            {(e.boxes ?? []).filter((q) => t >= q.s && (q.e == null || t < q.e)).map((q, j) => { const kb = pop(q.s), rr = R([q.r[0] - 10, q.r[1] - 8, q.r[2] + 10, q.r[3] + 12]);
              return <div key={`b${j}`} style={{position: 'absolute', ...rr, border: `5px solid ${q.c ?? PAL.red.bd}`, borderRadius: 12, opacity: Math.min(1, kb * 1.5), transform: `scale(${1.08 - 0.08 * kb})`}} />; })}
            {(e.marks ?? []).filter((q) => t >= q.s && !(C && q.r[1] >= C.y1)).map((q, j) => { const km = Math.min(1, (t - q.s) / 0.35), rr = R(q.r), c = q.c ?? (q.kind === 'ring' ? BLUE : PAL.red.bd);
              if (q.kind === 'ring') return <svg key={`m${j}`} style={{position: 'absolute', left: rr.left - 30, top: rr.top - 22, overflow: 'visible'}} width={rr.width + 60} height={rr.height + 44}>
                <ellipse cx={(rr.width + 60) / 2} cy={(rr.height + 44) / 2} rx={(rr.width + 50) / 2} ry={(rr.height + 34) / 2} fill="none" stroke={c} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - km} strokeLinecap="round" /></svg>;
              return <div key={`m${j}`} style={{position: 'absolute', left: rr.left - 8, top: rr.top + rr.height / 2 - 4, width: (rr.width + 16) * km, height: 8, background: c, borderRadius: 4}} />; })}
            {(e.notes ?? []).filter((q) => t >= q.s && (q.e == null || t < q.e)).map((q, j) => { const kn = pop(q.s);
              return <div key={`n${j}`} style={{position: 'absolute', left: -20, right: -20, top: q.y, display: 'flex', justifyContent: 'center', opacity: Math.min(1, kn * 1.5), transform: `translateY(${(1 - kn) * 16}px)`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: '3px solid #DDE2EC', borderRadius: 16, padding: '12px 26px', boxShadow: '0 8px 24px rgba(20,30,60,0.12)', fontWeight: 900, fontSize: 44, color: '#111', whiteSpace: 'nowrap', letterSpacing: -1}}>
                  {q.tag ? <span style={{background: q.tc ?? BLUE, color: '#fff', fontSize: 34, padding: '4px 14px', borderRadius: 8}}>{q.tag}</span> : null}<span>{rows(q.text, BLUE)}</span></div></div>; })}
          </div>;
        }
        if (e.k === 'bars') {
          // reading strength diagram: main sentence strong, restatements faint, contrast marker
          return <div key={i} style={{position: 'absolute', left: 90, right: 90, top: e.y, display: 'flex', flexDirection: 'column', gap: 22, opacity: Math.min(1, k * 1.4)}}>
            {e.items.filter((b) => t >= b.s).map((b, j) => { const kb = pop(b.s);
              if (b.but) return <div key={j} style={{display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, kb * 1.5)}}><div style={{flex: 1, height: 0, borderTop: `5px dashed ${PAL.red.bd}`}} />
                <div style={{fontWeight: 900, fontSize: 46, color: PAL.red.bd}}>{b.label}</div><div style={{flex: 1, height: 0, borderTop: `5px dashed ${PAL.red.bd}`}} /></div>;
              return <div key={j} style={{display: 'flex', alignItems: 'center', gap: 24, opacity: Math.min(1, kb * 1.5), transform: `translateX(${(1 - kb) * -30}px)`}}>
                <div style={{width: 150, textAlign: 'right', fontWeight: 900, fontSize: 44, color: b.strong ? BLUE : '#9AA3B5'}}>{b.label}</div>
                <div style={{flex: 1, height: b.strong ? 54 : 26, borderRadius: 14, background: b.strong ? BLUE : '#D5DAE4'}} /></div>; })}
          </div>;
        }
        if (e.k === 'circle') {
          const p = PAL[e.c];
          const sa = e.spot && t >= e.spot[0] - 0.3 && t < e.spot[1] + 0.3 ? Math.min(1, (t - e.spot[0] + 0.3) / 0.3, (e.spot[1] + 0.3 - t) / 0.3) : 0;
          return <div key={i} style={{position: 'absolute', left: e.x - e.r, top: e.y - e.r, width: e.r * 2, height: e.r * 2, transform: `scale(${(0.6 + 0.4 * k) * (1 + 0.12 * sa)})`, opacity: o, zIndex: sa > 0 ? 10 : 'auto',
            borderRadius: '50%', boxShadow: sa > 0 ? `0 0 0 3000px rgba(10,14,30,${0.55 * sa})` : 'none'}}>
            <div style={{width: '100%', height: '100%', borderRadius: '50%', background: p.bg, border: `6px solid ${p.bd}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: Math.min(64, (e.r * 1.6) / Math.max(...e.text.split('\n').map(em))), color: p.ink, lineHeight: 1.15}}>{rows(e.text, '#111')}</div>
            {e.sign ? <div style={{position: 'absolute', left: e.r - 32, top: e.r * 2 + 16, width: 64, height: 64, borderRadius: '50%', background: p.bg, border: `4px solid #111`, fontWeight: 900, fontSize: 52, lineHeight: '56px', textAlign: 'center', color: '#111'}}>{e.sign === '+' ? '+' : '−'}</div> : null}
          </div>;
        }
        if (e.k === 'text') return <div key={i} style={{position: 'absolute', left: e.center ? 0 : e.x, right: e.center ? 0 : undefined, top: e.y, textAlign: e.center ? 'center' : 'left', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: e.size ?? 64, color: e.color ?? '#111', opacity: o, lineHeight: 1.2}}>{rows(e.text, BLUE)}</div>;
        if (e.k === 'igcard') {
          // Instagram profile header replica (name, avatar ring, bio, stats)
          return <div key={i} style={{position: 'absolute', left: 70, right: 70, top: e.y, opacity: o, transform: `translateY(${(1 - k) * 30}px)`,
            background: '#fff', border: '3px solid #DDE2EC', borderRadius: 28, padding: '34px 40px 40px', color: '#111'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, fontWeight: 800, fontSize: 50}}>{e.name}
              <svg viewBox="0 0 40 40" width={44} height={44}><path d="M20 2 l5 4 6-1 2 6 5 3-2 6 2 6-5 3-2 6-6-1-5 4-5-4-6 1-2-6-5-3 2-6-2-6 5-3 2-6 6 1z" fill="#3897F0" /><path d="M13 20 l5 5 9-10" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            <div style={{display: 'flex', alignItems: 'center', gap: 36, marginTop: 30}}>
              <div style={{width: 220, height: 220, borderRadius: '50%', padding: 8, background: 'conic-gradient(from 200deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #D62976, #FA7E1E, #FEDA75)', flexShrink: 0}}>
                <Img src={staticFile(e.avatar)} style={{width: '100%', height: '100%', borderRadius: '50%', border: '6px solid #fff', boxSizing: 'border-box'}} /></div>
              <div style={{flex: 1}}>
                <div style={{fontWeight: 600, fontSize: 34, lineHeight: 1.35, whiteSpace: 'pre-line'}}>{e.bio}</div>
                <div style={{display: 'flex', gap: 80, marginTop: 22}}>
                  {e.stats.map(([n, l], j) => <div key={j}><div style={{fontWeight: 800, fontSize: 42}}>{n}</div><div style={{fontWeight: 500, fontSize: 30}}>{l}</div></div>)}
                </div>
              </div>
            </div>
          </div>;
        }
        if (e.k === 'igshot') {
          // plain screenshot of the real profile, soft rise-in, thin rounded frame
          const E = e as any;
          return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: E.y, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${(1 - k) * 30}px)`}}>
            <div style={{background: '#fff', borderRadius: 24, padding: '26px 30px', boxShadow: '0 10px 34px rgba(20,30,60,0.10)'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
                {E.avatar ? <div style={{width: 210, height: 210, borderRadius: '50%', padding: 7, background: 'conic-gradient(from 200deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #4F5BD5, #FEDA75)', flexShrink: 0}}>
                  <Img src={staticFile(E.avatar)} style={{width: '100%', height: '100%', borderRadius: '50%', border: '6px solid #fff', boxSizing: 'border-box'}} /></div> : null}
                {E.txt ? <div style={{fontFamily: FONT, color: '#111', whiteSpace: 'nowrap'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12, fontWeight: 800, fontSize: 56, lineHeight: 1.1}}>{E.txt.name}
                    <svg viewBox="0 0 40 40" width={44} height={44}><path d="M20 2 l5 4 6-1 2 6 5 3-2 6 2 6-5 3-2 6-6-1-5 4-5-4-6 1-2-6-5-3 2-6-2-6 5-3 2-6 6 1z" fill="#0095F6" /><path d="M13 20 l5 5 9-10" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span style={{fontWeight: 700, fontSize: 34, color: '#333', marginLeft: 6, letterSpacing: 2}}>···</span></div>
                  <div style={{fontWeight: 500, fontSize: 31, marginTop: 14}}>{E.txt.title}</div>
                  <div style={{display: 'flex', gap: 34, fontSize: 31, marginTop: 18}}>{E.txt.stats.map((st: any, j: number) => <span key={j} style={{fontWeight: 500}}>{st[0]} <b style={{fontWeight: 700}}>{st[1]}</b></span>)}</div>
                  {E.txt.cat ? <div style={{fontWeight: 500, fontSize: 27, color: '#737373', marginTop: 24}}>{E.txt.cat}</div> : null}
                  {E.txt.bio ? <div style={{display: 'flex', alignItems: 'center', gap: 10, fontWeight: 500, fontSize: 30, marginTop: 8}}><span style={{width: 26, height: 26, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #7FB2FF, #2A5BD7 70%)', display: 'inline-block'}} />{E.txt.bio}</div> : null}
                </div> : <Img src={staticFile(E.img)} style={{width: E.w ?? 860, display: 'block'}} />}</div></div>
          </div>;
        }
        if (e.k === 'igprof') {
          // instagram profile header: avatar ring left, stat columns right, name + bio below (no buttons)
          const E = e as any;
          return <div key={i} style={{position: 'absolute', left: 60, right: 60, top: E.y, opacity: o, transform: `scale(${0.85 + 0.15 * k})`}}>
            <div style={{background: '#fff', border: '3px solid #DDE2EC', borderRadius: 36, padding: '44px 46px 50px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 60, color: '#111', marginBottom: 34}}>{E.name}
                <svg viewBox="0 0 40 40" width={46} height={46}><path d="M20 2 l5 4 6-1 2 6 5 3-2 6 2 6-5 3-2 6-6-1-5 4-5-4-6 1-2-6-5-3 2-6-2-6 5-3 2-6 6 1z" fill="#3897F0" /><path d="M13 20 l5 5 9-10" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
              <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
                <div style={{width: 230, height: 230, borderRadius: '50%', padding: 8, background: 'conic-gradient(from 200deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #4F5BD5, #FEDA75)', flexShrink: 0}}>
                  <Img src={staticFile(E.avatar)} style={{width: '100%', height: '100%', borderRadius: '50%', border: '7px solid #fff', boxSizing: 'border-box'}} /></div>
                <div style={{flex: 1, display: 'flex', justifyContent: 'space-around'}}>
                  {E.stats.map((st: any, j: number) => <div key={j} style={{textAlign: 'center'}}>
                    <div style={{fontWeight: 900, fontSize: 76, color: '#111', lineHeight: 1.1}}>{st.v}</div>
                    <div style={{fontWeight: 700, fontSize: 40, color: '#555', marginTop: 6}}>{st.l}</div></div>)}
                </div>
              </div>
              <div style={{marginTop: 30, fontWeight: 800, fontSize: 46, color: '#111'}}>{E.title}</div>
              <div style={{marginTop: 8, fontWeight: 700, fontSize: 40, color: '#444', lineHeight: 1.4}}>{E.bio}</div>
            </div>
          </div>;
        }
        if (e.k === 'follow') {
          // follow prompt: profile card pops in, a tap ripple hits the button, button flips to following
          const done = t >= e.tap, kt = pop(e.tap);
          const rip = Math.max(0, Math.min(1, (t - e.tap + 0.25) / 0.5));
          return <div key={i} style={{position: 'absolute', left: 70, right: 70, top: e.y, opacity: o, transform: `scale(${0.85 + 0.15 * k})`}}>
            <div style={{background: '#fff', border: '3px solid #DDE2EC', borderRadius: 36, padding: '46px 44px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
              <div style={{width: 196, height: 196, borderRadius: '50%', padding: 8, background: 'conic-gradient(from 200deg, #FEDA75, #FA7E1E, #D62976, #962FBF, #4F5BD5, #FEDA75)', flexShrink: 0}}>
                <Img src={staticFile(e.avatar)} style={{width: '100%', height: '100%', borderRadius: '50%', border: '6px solid #fff', boxSizing: 'border-box'}} /></div>
              <div style={{flex: 1}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, fontWeight: 800, fontSize: 64, color: '#111'}}>{e.name}
                  <svg viewBox="0 0 40 40" width={50} height={50}><path d="M20 2 l5 4 6-1 2 6 5 3-2 6 2 6-5 3-2 6-6-1-5 4-5-4-6 1-2-6-5-3 2-6-2-6 5-3 2-6 6 1z" fill="#3897F0" /><path d="M13 20 l5 5 9-10" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                <div style={{fontWeight: 700, fontSize: 36, color: '#6B7280', marginTop: 6}}>{e.sub}</div>
              </div>
            </div>
            {(e as any).followers ? <div style={{marginTop: 36, paddingTop: 30, borderTop: '3px solid #EEF0F4', display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20, fontWeight: 800, color: '#111'}}>
              <span style={{fontSize: 48, color: '#6B7280'}}>팔로워</span><span style={{fontSize: 84, fontWeight: 900}}>{(e as any).followers}</span></div> : null}
            {(e as any).noBtn ? null : <div style={{position: 'relative', marginTop: 40}}>
              <div style={{background: done ? '#EFEFEF' : '#0095F6', color: done ? '#111' : '#fff', fontWeight: 900, fontSize: 76, textAlign: 'center', padding: '28px 0', borderRadius: 24,
                border: done ? '4px solid #DBDBDB' : '4px solid #0095F6',
                transform: `scale(${done ? 0.96 + 0.04 * kt : 1 + 0.045 * Math.sin((t - e.s) * 7)})`}}>{done ? '팔로잉 ✓' : '+ 팔로우'}</div>
              {rip > 0 && rip < 1 ? <div style={{position: 'absolute', left: '50%', top: '50%', width: 420 * rip, height: 420 * rip, marginLeft: -210 * rip, marginTop: -210 * rip,
                borderRadius: '50%', background: 'rgba(0,149,246,0.25)', opacity: 1 - rip}} /> : null}
            </div>}
          </div>
          </div>;
        }
        if (e.k === 'point') {
          const v = e.v ?? 'arrow', dt = t - e.s;
          if (v === 'line') {
            // simple black arrow drawn on from upper-right, tip at (x, y), gentle nudge toward the tip
            const p = Math.min(1, dt / 0.3), n = dt > 0.3 ? Math.abs(Math.sin((dt - 0.3) * 6)) * 14 : 0;
            const ux = -0.5, uy = 0.866, len = 260;           // direction toward the tip (down-left)
            const tx = e.x + ux * n, ty = e.y + uy * n, sx = tx - ux * len, sy = ty - uy * len;
            const hx = (a: number) => tx - 70 * (ux * Math.cos(a) - uy * Math.sin(a)), hy = (a: number) => ty - 70 * (uy * Math.cos(a) + ux * Math.sin(a));
            const line = `M ${sx} ${sy} L ${sx + (tx - sx) * p} ${sy + (ty - sy) * p}`, head = `M ${hx(0.6)} ${hy(0.6)} L ${tx} ${ty} L ${hx(-0.6)} ${hy(-0.6)}`;
            return <div key={i} style={{position: 'absolute', left: 0, top: 0}}>
              <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
                <path d={line} stroke="#fff" strokeWidth={30} strokeLinecap="round" fill="none" />
                {p >= 1 ? <path d={head} stroke="#fff" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
                <path d={line} stroke={BLUE} strokeWidth={16} strokeLinecap="round" fill="none" />
                {p >= 1 ? <path d={head} stroke={BLUE} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}
              </svg>
              {e.label ? <div style={{position: 'absolute', left: sx + 20, top: sy - 70, background: BLUE, color: '#fff', fontWeight: 900, fontSize: 40, padding: '8px 24px', borderRadius: 999,
                whiteSpace: 'nowrap', opacity: Math.min(1, dt / 0.25), transform: `scale(${0.8 + 0.2 * k})`, transformOrigin: '0 100%'}}>{e.label}</div> : null}
            </div>;
          }
          if (v === 'curve') {
            // thin hand-drawn curve drawn on from the caption toward the target, small label at its start
            const p = Math.min(1, dt / 0.6), L = 700;
            return <div key={i} style={{position: 'absolute', left: 0, top: 0}}>
              <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
                <path d={`M ${e.x + 330} ${e.y - 20} C ${e.x + 300} ${e.y + 90}, ${e.x + 140} ${e.y + 70}, ${e.x + 40} ${e.y + 10}`} fill="none" stroke={BLUE} strokeWidth={9} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
                {p >= 1 ? <path d={`M ${e.x + 78} ${e.y - 8} L ${e.x + 40} ${e.y + 10} L ${e.x + 76} ${e.y + 36}`} fill="none" stroke={BLUE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
              </svg>
              <div style={{position: 'absolute', left: e.x + 250, top: e.y - 96, fontWeight: 900, fontSize: 46, color: BLUE, opacity: Math.min(1, dt / 0.3), whiteSpace: 'nowrap'}}>{e.label ?? '여기서 팔로우!'}</div>
            </div>;
          }
          if (v === 'ring') {
            // pulsing rings on the spot + small pill label
            const rings = [0, 0.5, 1].map((d) => ((dt + d) % 1.5) / 1.5);
            return <div key={i} style={{position: 'absolute', left: e.x, top: e.y, opacity: o}}>
              {rings.map((r, j) => <div key={j} style={{position: 'absolute', left: -34 - 56 * r, top: -34 - 56 * r, width: 68 + 112 * r, height: 68 + 112 * r, borderRadius: '50%', border: `5px solid ${BLUE}`, opacity: 1 - r}} />)}
              <div style={{position: 'absolute', left: -16, top: -16, width: 32, height: 32, borderRadius: '50%', background: BLUE}} />
              <div style={{position: 'absolute', left: 100, top: -38, background: BLUE, color: '#fff', fontWeight: 900, fontSize: 44, padding: '10px 26px', borderRadius: 999, whiteSpace: 'nowrap', transform: `scale(${0.8 + 0.2 * k})`, transformOrigin: '0 50%'}}>{e.label ?? '팔로우는 여기!'}</div>
            </div>;
          }
          if (v === 'tap') {
            // hand cursor glides in and taps the spot (ripple on each tap)
            const slide = Math.min(1, dt / 0.5), tp = Math.max(0, dt - 0.5) % 1.0, press = tp < 0.15 ? tp / 0.15 : tp < 0.3 ? 1 - (tp - 0.15) / 0.15 : 0;
            const rip = dt > 0.5 ? Math.min(1, tp / 0.6) : 0;
            return <div key={i} style={{position: 'absolute', left: e.x, top: e.y, opacity: o}}>
              {rip > 0 ? <div style={{position: 'absolute', left: -70 * rip - 20, top: -70 * rip - 20, width: 140 * rip + 40, height: 140 * rip + 40, borderRadius: '50%', background: 'rgba(35,82,232,0.25)', opacity: 1 - rip}} /> : null}
              <svg viewBox="0 0 64 80" width={120} height={150} style={{position: 'absolute', left: -28 + (1 - slide) * 260, top: -8 + (1 - slide) * 120 + press * 10, transform: `scale(${1 - press * 0.08})`}}>
                <path d="M22 4c4 0 7 3 7 7v22l3-1c3-1 6 1 7 3l1 3 3-1c3-1 6 1 7 4l1 2 2-1c3 0 6 2 6 5v14c0 9-7 17-17 17H34c-7 0-12-4-15-10L8 46c-2-3-1-6 2-8s6-1 8 1l3 4V11c0-4 3-7 7-7z" fill="#fff" stroke="#111" strokeWidth={4} strokeLinejoin="round" />
              </svg>
              <div style={{position: 'absolute', left: 120, top: -110, color: '#111', fontWeight: 900, fontSize: 44, whiteSpace: 'nowrap', opacity: Math.min(1, dt / 0.4)}}>{e.label ?? '팔로우 꾹!'}</div>
            </div>;
          }
          const b = Math.abs(Math.sin(dt * 8)) * 26 * Math.min(1, k);
          return <svg key={i} width={340} height={130} viewBox="0 0 340 130" style={{position: 'absolute', left: e.x + b + (1 - Math.min(1, k)) * 300, top: e.y - 65, opacity: o, overflow: 'visible'}}>
            <path d="M4 65 L100 4 L100 40 L336 40 L336 90 L100 90 L100 126 Z" fill="#FFE600" stroke="#111" strokeWidth={9} strokeLinejoin="round" />
          </svg>;
        }
        if (e.k === 'hltext') {
          // big centered lines, each gets a highlighter sweep paced to the narration
          return <div key={i} style={{position: 'absolute', top: e.y, left: 0, right: 0, textAlign: 'center', opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
            {e.lines.map((ln, j) => {
              const sw = Math.max(0, Math.min(1, (t - ln.s) / ln.d));
              const ke = ln.emoji && ln.es !== undefined && t >= ln.es ? pop(ln.es) : 0;
              return <div key={j} style={{display: 'flex', alignItems: 'center', gap: 6}}>
                <span style={{fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: e.size, color: '#111', lineHeight: 1.15, padding: '0 10px',
                  backgroundImage: 'linear-gradient(rgba(255,226,0,0.6), rgba(255,226,0,0.6))', backgroundRepeat: 'no-repeat', backgroundSize: `${sw * 100}% 45%`, backgroundPosition: '0 88%'}}>{rows(ln.text, BLUE)}</span>
                {ln.emoji ? <Img src={staticFile(`emoji/${ln.emoji}.png`)} style={{width: e.size * 1.15, height: e.size * 1.15, opacity: Math.min(1, ke * 1.5), transform: `scale(${Math.min(1.15, ke * 1.15)})`}} /> : null}
              </div>;
            })}
          </div>;
        }
        if (e.k === 'tip') {
          return <div key={i} style={{position: 'absolute', top: e.y, left: 90, right: 90, opacity: o, transform: `scale(${0.9 + 0.1 * Math.min(1, k)})`,
            background: '#fff', border: `4px solid ${BLUE}`, borderRadius: 20, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{background: BLUE, color: '#fff', fontWeight: 900, fontSize: 34, padding: '6px 18px', borderRadius: 10, flexShrink: 0}}>TIP</div>
            <div style={{fontWeight: 800, fontSize: 40, color: '#222', lineHeight: 1.3}}>{rows(e.text, BLUE)}</div>
          </div>;
        }
        if (e.k === 'pat') {
          // pattern family: English openers (serif) stacked in a card, then '= meaning' pill
          const km = pop(e.ms);
          return <div key={i} style={{position: 'absolute', top: e.y, left: 60, right: 60, opacity: o}}>
            <div style={{background: '#fff', border: '3px solid #DDE2EC', borderRadius: 24, padding: '34px 40px', display: 'flex', flexDirection: 'column', gap: 18}}>
              {e.items.filter((it) => t >= it.s).map((it, j) => {
                const ki = pop(it.s);
                return <div key={j} style={{fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 56, color: '#111', opacity: Math.min(1, ki * 1.4), transform: `translateX(${(1 - ki) * 40}px)`}}>{it.text}</div>;
              })}
            </div>
            {t >= e.ms ? <div style={{position: 'absolute', top: 360, left: 0, right: 0, textAlign: 'center', transform: `scale(${0.8 + 0.2 * Math.min(1, km)})`, opacity: Math.min(1, km * 1.4)}}>
              <span style={{fontWeight: 900, fontSize: 72, color: '#fff', background: BLUE, padding: '10px 40px', borderRadius: 999}}>= {e.mean}</span></div> : null}
          </div>;
        }
        if (e.k === 'focus') {
          // emphasis: dim everything, show one chunk big with a highlighter sweep, then symbol rows (✕ / ○)
          const sw = Math.max(0, Math.min(1, (t - e.s - 0.25) / 0.7));
          const fade = e.e !== undefined ? Math.min(1, (e.e - t) / 0.25) : 1;
          return <div key={i} style={{position: 'absolute', left: 50, right: 50, top: e.y, zIndex: 15, background: '#fff', borderRadius: 30, padding: '46px 40px 48px',
            boxShadow: `0 0 0 3000px rgba(10,14,30,${0.6 * Math.min(1, k) * fade})`, opacity: Math.min(1, k * 1.4) * fade, transform: `scale(${0.85 + 0.15 * Math.min(1, k)})`, textAlign: 'center'}}>
            {e.sub ? <div style={{fontWeight: 900, fontSize: 40, color: BLUE, marginBottom: 18}}>{e.sub}</div> : null}
            <span style={{fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 80, color: '#111', padding: '0 12px', borderRadius: 8,
              backgroundImage: 'linear-gradient(rgba(255,226,0,0.6), rgba(255,226,0,0.6))', backgroundRepeat: 'no-repeat', backgroundSize: `${sw * 100}% 74%`, backgroundPosition: '0 85%'}}>{e.text}</span>
            <div style={{marginTop: 46, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center'}}>
              {e.rows.filter((r) => t >= r.s).map((r, j) => {
                const kr = pop(r.s), col = r.mark === 'x' ? PAL.red.bd : BLUE;
                return <div key={j} style={{display: 'flex', alignItems: 'center', gap: 22, fontWeight: 900, fontSize: 54, color: '#111', opacity: Math.min(1, kr * 1.4), transform: `translateY(${(1 - kr) * 14}px)`}}>
                  {r.mark === 'arrow' ? <span style={{color: BLUE, fontSize: 50}}>→</span> : <svg viewBox="0 0 100 100" width={64} height={64}>{r.mark === 'x'
                    ? <path d="M18 18 L82 82 M82 18 L18 82" stroke={col} strokeWidth={14} strokeLinecap="round" />
                    : <circle cx="50" cy="50" r="36" stroke={col} strokeWidth={13} fill="none" />}</svg>}
                  <span style={{textDecoration: r.mark === 'x' ? 'line-through' : 'none', textDecorationColor: col, textDecorationThickness: 6, color: r.mark === 'x' ? '#8A93A6' : r.mark === 'arrow' ? BLUE : '#111', fontSize: r.mark === 'arrow' ? 48 : undefined}}>{r.text}</span>
                </div>;
              })}
            </div>
          </div>;
        }
        if (e.k === 'hlcard') {
          // sentence card: highlighter sweep per chunk paced to the narration, gloss under each chunk
          const HLC = ['rgba(255,226,0,0.55)', 'rgba(120,200,255,0.55)', 'rgba(255,150,190,0.5)', 'rgba(140,230,150,0.55)'];
          return <div key={i} style={{position: 'absolute', top: e.y, left: 60, right: 60, background: '#fff', border: '3px solid #DDE2EC', borderRadius: 24, padding: '40px 36px 30px',
            display: 'flex', flexWrap: 'wrap', columnGap: 18, rowGap: 26, opacity: o, transform: `translateY(${(1 - Math.min(1, k)) * 30}px)`}}>
            {e.chunks.map((c, j) => {
              const sw = Math.max(0, Math.min(1, (t - c.s) / c.d)), gs = c.s + c.d * 0.6, kg = pop(gs);
              return <div key={j} style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                <span style={{fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 54, color: '#111', lineHeight: 1.35, padding: '0 6px', borderRadius: 6,
                  backgroundImage: `linear-gradient(${HLC[j % 4]}, ${HLC[j % 4]})`, backgroundRepeat: 'no-repeat', backgroundSize: `${sw * 100}% 72%`, backgroundPosition: '0 85%'}}>{c.text}</span>
                <span style={{marginTop: 8, marginLeft: 4, fontWeight: 800, fontSize: 34, color: BLUE, opacity: t >= gs ? Math.min(1, kg * 1.4) : 0, transform: `translateY(${(1 - kg) * 10}px)`}}>{c.gloss}</span>
              </div>;
            })}
          </div>;
        }
        if (e.k === 'emoji') {
          const z = e.size ?? 140, bob = Math.sin((t - e.s) * 3) * 6;
          return <Img key={i} src={staticFile(`emoji/${e.name}.png`)} style={{position: 'absolute', left: e.x - z / 2, top: e.y - z / 2 + bob, width: z, height: z,
            transform: `scale(${Math.min(1.15, k * 1.15)}) rotate(${e.rot ?? 0}deg)`, opacity: o}} />;
        }
        if (e.k === 'tick') {
          // hand-drawn check / cross, stroke drawn on at its timing
          const p = Math.min(1, Math.max(0, (t - e.s) / 0.35));
          const col = e.c ? PAL[e.c].bd : (e.type === 'check' ? BLUE : PAL.red.bd);
          const L = 300;
          const paths = e.type === 'check' ? ['M10 55 L40 85 L95 15'] : ['M15 15 L85 85', 'M85 15 L15 85'];
          return <svg key={i} viewBox="0 0 100 100" style={{position: 'absolute', left: e.x - e.size / 2, top: e.y - e.size / 2, width: e.size, height: e.size, overflow: 'visible'}}>
            {paths.map((d, j) => { const q = Math.min(1, Math.max(0, p * paths.length - j));
              return <path key={j} d={d} fill="none" stroke={col} strokeWidth={e.type === 'x' ? 9 : 13} strokeOpacity={e.type === 'x' ? 0.75 : 1} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - q)} />; })}
          </svg>;
        }
        if (e.k === 'arrow') return <div key={i} style={{position: 'absolute', left: e.x, top: e.y, width: e.w * Math.min(1, k), height: 8, background: '#111', borderRadius: 4}}>
          <div style={{position: 'absolute', right: -6, top: -14, width: 0, height: 0, borderTop: '18px solid transparent', borderBottom: '18px solid transparent', borderLeft: '28px solid #111'}} /></div>;
        if (e.k === 'img') return <div key={i} style={{position: 'absolute', left: e.x, top: e.y, width: e.w, opacity: o, transform: `translateY(${(1 - k) * 30}px)`}}>
          <Img src={staticFile(e.src)} style={{width: '100%', display: 'block', border: '2px solid #DDE2EC', borderRadius: e.rad ?? 0}} />
          {e.cap ? <div style={{marginTop: 14, marginLeft: -200, marginRight: -200, textAlign: 'center', fontWeight: 800, fontSize: 32, color: '#111'}}>{e.cap}</div> : null}</div>;
        // serif example card with labelled boxes over phrases
        const parts = e.text.split(/(\[[^\]]+\])/).filter(Boolean);
        let mi = 0;
        return <div key={i} style={{position: 'absolute', left: e.x, top: e.y, width: e.w, background: '#fff', border: '3px solid #DDE2EC', borderRadius: 18, padding: '70px 36px 34px', opacity: o,
          fontFamily: 'Georgia, "Times New Roman", serif', fontSize: e.size ?? 48, lineHeight: 2.1, color: '#222'}}>
          {parts.map((p, j) => {
            if (!p.startsWith('[')) return <React.Fragment key={j}>{p}</React.Fragment>;
            const m = e.marks?.[mi++];
            if (!m || t < m.s) return <React.Fragment key={j}>{p.slice(1, -1)}</React.Fragment>;
            const pp = PAL[m.c], km = pop(m.s);
            return <span key={j} style={{position: 'relative', background: pp.bg, border: `4px solid ${pp.bd}`, borderRadius: 6, padding: '2px 8px'}}>{p.slice(1, -1)}
              <span style={{position: 'absolute', left: '50%', bottom: '100%', transform: `translate(-50%, -6px) scale(${0.7 + 0.3 * km})`, whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 900, fontSize: 36, lineHeight: 1.2,
                color: '#fff', background: pp.bd, padding: '4px 14px', borderRadius: 8}}>{m.label}</span></span>;
          })}
        </div>;
      })}</div>
      {l ? <div style={{position: 'absolute', left: 0, right: 0, top: capTop - (l.text.split('\n').length - 1) * 50, display: 'flex', justifyContent: 'center', zIndex: 20}}>
        <div style={{background: '#111', color: '#fff', fontWeight: 800, fontSize: Math.min(62, 930 / Math.max(...l.text.split('\n').map(em))), lineHeight: capLs != null ? 1.4 : 1.3, textAlign: 'center', padding: capLs != null ? '16px 40px' : '14px 34px', whiteSpace: 'nowrap', letterSpacing: capLs ?? -1}}>{rows(l.text, '#FFD84D')}</div></div> : null}
      <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 52, color: BLUE}}>누보영어</div>
    </AbsoluteFill>
  );
};
