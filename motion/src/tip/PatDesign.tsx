import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../theme';
import {DISPLAY} from '../fonts';
import '../fonts';

/** Design samples for the pattern scenes: three richer looks (stills). */
export type PatDesignProps = {look: 'A' | 'B' | 'C'; n: number; step: string; items: string[]; mean: string; tip: string; caption: string; accent: string; accentBg: string; pal?: {band: string; t1: string; t2: string; card: string; cardInk: string; bullet: string; marker: string; num: string; tipBg: string; tipBd: string; tipLabel: string; tipKey: string}};
const BLUE = '#2352E8', NAVY = '#0E1A3B', YEL = '#FFE14D';
const serif = 'Georgia, "Times New Roman", serif';
const rows = (t: string, key: string) => t.split(/(\{[^}]+\})/).filter(Boolean).map((p, j) => p.startsWith('{') ? <span key={j} style={{color: key}}>{p.slice(1, -1)}</span> : <React.Fragment key={j}>{p}</React.Fragment>);

export const PatDesign: React.FC<PatDesignProps> = ({look, n, step, items, mean, tip, caption, accent, accentBg, pal}) => {
  const P = pal ?? {band: '#000', t1: '#16FEE8', t2: '#EBFF0D', card: NAVY, cardInk: '#fff', bullet: YEL, marker: YEL, num: accent, tipBg: '#FFF7CC', tipBd: '#F2C94C', tipLabel: '#F2994A', tipKey: '#D9480F'};
  const grid: React.CSSProperties = {background: '#fff', backgroundImage: 'linear-gradient(rgba(40,60,100,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(40,60,100,0.055) 2px, transparent 2px)', backgroundSize: '60px 60px'};
  return (
    <AbsoluteFill style={{...grid, fontFamily: FONT}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 300, background: P.band, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 30,
        textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 86, lineHeight: 1.2, color: P.t1}}><div>이렇게 해석하면<br /><span style={{color: P.t2}}>3등급도 안 나옵니다</span></div></div>

      {look === 'A' ? (<>
        {/* A: colored chapter header + navy pattern card + yellow marker meaning + sticky tip */}
        <div style={{position: 'absolute', top: 340, left: 60, right: 60, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 96, height: 96, borderRadius: 24, background: P.num, color: '#fff', fontWeight: 900, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
          <div style={{fontWeight: 900, fontSize: 72, color: '#111'}}>{step}</div>
        </div>
        <div style={{position: 'absolute', top: 480, left: 60, right: 60, background: P.card, borderRadius: 28, padding: '40px 44px', display: 'flex', flexDirection: 'column', gap: 20}}>
          <div style={{fontWeight: 800, fontSize: 30, color: P.cardInk, opacity: 0.6, letterSpacing: 2}}>PATTERN</div>
          {items.map((t, i) => <div key={i} style={{fontFamily: serif, fontSize: 56, color: P.cardInk}}><span style={{color: P.bullet}}>▸ </span>{t}</div>)}
        </div>
        <div style={{position: 'absolute', top: 920, left: 0, right: 0, textAlign: 'center'}}>
          <span style={{fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 92, color: '#111', padding: '0 16px',
            backgroundImage: `linear-gradient(${P.marker}, ${P.marker})`, backgroundRepeat: 'no-repeat', backgroundSize: '100% 42%', backgroundPosition: '0 88%'}}>= {mean}</span>
        </div>
        <div style={{position: 'absolute', top: 1110, left: 90, right: 90, background: P.tipBg, border: `3px solid ${P.tipBd}`, borderRadius: 18, padding: '20px 28px', transform: 'rotate(-1.2deg)',
          display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{background: P.tipLabel, color: '#fff', fontWeight: 900, fontSize: 32, padding: '4px 16px', borderRadius: 8}}>TIP</div>
          <div style={{fontWeight: 800, fontSize: 38, color: '#3A3A3A'}}>{rows(tip, P.tipKey)}</div>
        </div>
      </>) : null}

      {look === 'B' ? (<>
        {/* B: per-chapter color theme: tinted panel, big watermark number, chips for patterns, formula meaning bar */}
        <div style={{position: 'absolute', top: 300, left: 0, right: 0, height: 640, background: accentBg, overflow: 'hidden'}}>
          <div style={{position: 'absolute', right: -20, top: -60, fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 420, color: accent, opacity: 0.12, lineHeight: 1}}>0{n}</div>
          <div style={{position: 'absolute', top: 40, left: 60, display: 'inline-flex', alignItems: 'center', gap: 14, background: accent, color: '#fff', fontWeight: 900, fontSize: 46, padding: '10px 30px', borderRadius: 999}}>STEP {n} · {step}</div>
          <div style={{position: 'absolute', top: 170, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 22}}>
            {items.map((t, i) => <div key={i} style={{alignSelf: 'flex-start', background: '#fff', borderRadius: 18, padding: '14px 28px', fontFamily: serif, fontSize: 54, color: '#111', borderLeft: `10px solid ${accent}`}}>{t}</div>)}
          </div>
        </div>
        <div style={{position: 'absolute', top: 990, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, background: '#111', borderRadius: 24, padding: '26px 30px'}}>
          <div style={{fontWeight: 900, fontSize: 40, color: '#9AA3B5'}}>해석</div>
          <div style={{fontWeight: 900, fontSize: 48, color: '#fff'}}>→</div>
          <div style={{fontWeight: 900, fontSize: 70, color: YEL}}>{mean}</div>
        </div>
        <div style={{position: 'absolute', top: 1160, left: 60, right: 60, border: `3px dashed ${accent}`, borderRadius: 18, padding: '18px 26px', background: '#fff', fontWeight: 800, fontSize: 38, color: '#333', textAlign: 'center'}}>
          <span style={{color: accent, fontWeight: 900}}>TIP  </span>{rows(tip, accent)}</div>
      </>) : null}

      {look === 'C' ? (<>
        {/* C: notebook-like flash card: card with tab label, pattern list with check bullets, big stamp meaning, tip as speech bubble */}
        <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: accent, color: '#fff', fontWeight: 900, fontSize: 48, padding: '10px 36px', borderRadius: '18px 18px 0 0'}}>{n}. {step}</div></div>
        <div style={{position: 'absolute', top: 440, left: 60, right: 60, background: '#fff', border: `5px solid ${accent}`, borderRadius: 28, padding: '40px 44px 120px', display: 'flex', flexDirection: 'column', gap: 20}}>
          {items.map((t, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 46, height: 46, borderRadius: '50%', background: accentBg, color: accent, fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontFamily: serif, fontSize: 54, color: '#111'}}>{t}</div></div>)}
        </div>
        <div style={{position: 'absolute', top: 790, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{background: '#E8352B', color: '#fff', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 76, padding: '14px 48px', borderRadius: 20, transform: 'rotate(-3deg)', border: '6px solid #fff'}}>{mean}!</div></div>
        <div style={{position: 'absolute', top: 1060, left: 90, right: 90}}>
          <div style={{background: NAVY, color: '#fff', borderRadius: 26, padding: '22px 30px', fontWeight: 800, fontSize: 38, textAlign: 'center'}}>
            <span style={{color: YEL, fontWeight: 900}}>TIP </span>{rows(tip, YEL)}</div>
          <div style={{width: 0, height: 0, marginLeft: 120, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `26px solid ${NAVY}`}} />
        </div>
      </>) : null}

      <div style={{position: 'absolute', left: 0, right: 0, top: 1470, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#111', color: '#fff', fontWeight: 800, fontSize: 58, padding: '14px 34px', whiteSpace: 'nowrap', letterSpacing: -1}}>{rows(caption, '#FFD84D')}</div></div>
      <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, textAlign: 'center', fontFamily: DISPLAY.gothic, fontWeight: 800, fontSize: 52, color: BLUE}}>누보영어</div>
    </AbsoluteFill>
  );
};
