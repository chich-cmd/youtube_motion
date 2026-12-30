import React from 'react';
import {Img, staticFile} from 'remotion';
import {DISPLAY} from '../fonts';

/** Study-tip motion pieces (k = 'm_*'): gauge bars, subject burst, step flow, Q/A notebook with fold + flip, vs card, flashcards, speedometer, 1-3-7 calendar, exam sheet, comment bubble. */
type P = {e: any; t: number; pop: (s: number) => number; BLUE: string; RED: string};
const INK = '#111', MUTE = '#9AA3B5', LINE = '#DDE2EC';
const rows = (txt: string, key: string) => txt.split('\n').map((r, i) => (
  <div key={i}>{r.split(/(\{[^}]+\})/).filter(Boolean).map((p, j) => p.startsWith('{') ? <span key={j} style={{color: key}}>{p.slice(1, -1)}</span> : <React.Fragment key={j}>{p}</React.Fragment>)}</div>));
const cl = (x: number) => Math.max(0, Math.min(1, x));
const type = (txt: string, t: number, s: number, d: number) => t < s ? '' : [...txt].slice(0, Math.ceil([...txt].length * cl((t - s) / d))).join('');
const Emo = ({n, z, k = 1, style}: {n: string; z: number; k?: number; style?: React.CSSProperties}) =>
  <Img src={staticFile(`emoji/${n}.png`)} style={{width: z, height: z, transform: `scale(${Math.min(1.15, k * 1.15)})`, opacity: Math.min(1, k * 2), ...style}} />;
const card: React.CSSProperties = {background: '#fff', border: `3px solid ${LINE}`, borderRadius: 28, boxShadow: '0 16px 44px rgba(20,30,60,0.14)'};

export const Mm: React.FC<P> = ({e, t, pop, BLUE, RED}) => {
  const k = e.instant ? 1 : pop(e.s), out = e.e != null ? cl((t - (e.e - 0.25)) / 0.25) : 0;
  const wrap = (child: React.ReactNode, extra: React.CSSProperties = {}) =>
    <div style={{position: 'absolute', left: 0, right: 0, top: e.y, opacity: Math.min(1, k * 1.6) * (1 - out), transform: `translateY(${(1 - k) * 40 - out * 20}px) scale(${e.sc ?? 1})`, transformOrigin: '50% 0', ...extra}}>{child}</div>;
  const G = DISPLAY.gothic;

  if (e.k === 'm_big') {
    // punchy title: words drop in one by one, optional emoji pops at the side
    return wrap(<div style={{textAlign: 'center'}}>
      {e.lines.map((ln: any, j: number) => { const kl = e.instant ? 1 : t >= ln.s ? pop(ln.s) : 0;
        if (ln.pill) return <div key={j} style={{display: 'flex', justifyContent: 'center', margin: '10px 0', opacity: Math.min(1, kl * 1.6), transform: `scale(${(0.5 + 0.5 * kl) * (e.clean ? 1 : 1 + 0.04 * Math.sin(t * 5))})`}}>
          <div style={{background: ln.pill, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: ln.size ?? 130, borderRadius: 999, padding: e.clean ? '18px 60px' : '20px 70px', letterSpacing: e.clean ? 2 : -2, boxShadow: e.clean ? 'none' : '0 18px 44px rgba(20,30,60,0.25)'}}>{ln.text}</div></div>;
        return <div key={j} style={{fontFamily: G, fontWeight: 800, fontSize: ln.size ?? e.size ?? 96, lineHeight: e.clean ? 1.42 : 1.2, color: INK, letterSpacing: e.ls ?? (e.clean ? 2 : -2), whiteSpace: 'nowrap', opacity: Math.min(1, kl * 1.6),
          transform: `translateY(${(1 - kl) * -60}px) scale(${0.7 + 0.3 * kl})`}}>{ln.hl ? <span style={{display: 'inline-block', padding: '0 14px', backgroundImage: `linear-gradient(transparent 52%, ${ln.hl.c ?? '#FFE45C'} 52%, ${ln.hl.c ?? '#FFE45C'} 92%, transparent 92%)`,
            backgroundRepeat: 'no-repeat', backgroundSize: `${cl((t - ln.hl.s) / (ln.hl.d ?? 0.4)) * 100}% 100%`}}>{ln.text}</span> : rows(ln.text, ln.c ?? BLUE)}</div>; })}
      {e.emoji ? (() => { const seq = e.emoji.seq ?? [{n: e.emoji.n, s: e.emoji.s}]; const cur = [...seq].reverse().find((q: any) => t >= q.s) ?? seq[0];
        const ke = e.instant && cur.s <= e.s ? 1 : t >= cur.s ? pop(cur.s) : 0;
        return <div style={{display: 'flex', justifyContent: 'center', marginTop: 24}}><Emo n={cur.n} z={cur.z ?? e.emoji.z ?? 170} k={ke}
        style={{transform: `scale(${Math.min(1.15, ke * 1.15)}) rotate(${Math.sin(t * 4) * 8}deg)`}} /></div>; })() : null}
      {e.card && t >= e.card.s ? (() => { const kc = pop(e.card.s);
        return <div style={{display: 'flex', justifyContent: 'center', marginTop: 34, opacity: Math.min(1, kc * 1.5), transform: `translateY(${(1 - kc) * 30}px)`}}>
          <div style={{...card, boxShadow: 'none', padding: '26px 40px', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: e.card.fs ?? 46, color: '#2A2A2A', whiteSpace: 'nowrap'}}>
            {e.card.pre}<span style={{display: 'inline-block', minWidth: 230, borderBottom: '3px solid #2A2A2A', lineHeight: 1.05, backgroundImage: 'linear-gradient(transparent 8%, #FFE58A 8%, #FFE58A 100%)', backgroundRepeat: 'no-repeat', backgroundSize: `${cl((t - e.card.h) / 0.5) * 100}% 100%`}}>{'\u00A0'}</span>{e.card.post}</div></div>; })() : null}
    </div>);
  }

  if (e.k === 'm_exam') {
    // exam sheet: question line, empty answer box with blinking cursor, sweat emoji; '?' marks pop around the head
    const blink = Math.floor(t * 2.5) % 2 === 0;
    return wrap(<div style={{display: 'flex', justifyContent: 'center'}}>
      <div style={{...card, width: 760, padding: '40px 46px', position: 'relative', transform: `rotate(${-2 + 2 * k}deg)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 40, color: INK}}><span>시험지</span><span style={{color: RED}}>점수 ___</span></div>
        <div style={{height: 3, background: INK, margin: '18px 0 30px'}} />
        <div style={{fontWeight: 800, fontSize: 46, color: INK}}>Q. {e.q}</div>
        <div style={{marginTop: 26, height: 110, border: `4px dashed ${MUTE}`, borderRadius: 16, display: 'flex', alignItems: 'center', padding: '0 26px', fontWeight: 900, fontSize: 60, color: MUTE}}>
          {t >= e.blank ? <span>{'...?'}</span> : null}<span style={{width: 5, height: 64, background: blink ? INK : 'transparent', marginLeft: 8}} /></div>
        {[[-24, -40, 0], [660, -60, 0.25], [690, 200, 0.5]].map(([x, y, d], j) => { const kq = t >= e.blank + d ? pop(e.blank + d) : 0;
          return <div key={j} style={{position: 'absolute', left: x, top: y, fontFamily: G, fontWeight: 800, fontSize: 110, color: RED, opacity: Math.min(1, kq * 2), transform: `scale(${kq}) rotate(${(j - 1) * 14}deg)`}}>?</div>; })}
        {e.emoji && t >= e.emoji.s ? <div style={{position: 'absolute', right: -30, bottom: -70}}><Emo n={e.emoji.n} z={170} k={pop(e.emoji.s)} /></div> : null}
      </div></div>);
  }

  if (e.k === 'm_gauge') {
    // two power bars: label, animated fill, optional later re-fill (to), verdict marks
    return wrap(<div style={{margin: '0 70px', ...card, padding: '40px 44px', display: 'flex', flexDirection: 'column', gap: 40}}>
      {e.rows.filter((r: any) => t >= r.s).map((r: any, j: number) => {
        const kr = pop(r.s), v0 = r.v * cl((t - r.s) / 0.7), v = r.to && t >= r.to.s ? r.v + (r.to.v - r.v) * cl((t - r.to.s) / 0.9) : v0;
        const col = r.c === 'red' ? RED : BLUE, mk = (e.marks ?? []).find((m: any) => m.i === j && t >= m.s), km = mk ? cl((t - mk.s) / 0.35) : 0;
        const shake = r.c === 'red' && !r.to ? Math.sin(t * 30) * 3 * cl((t - r.s - 0.7) / 0.2) * (t < r.s + 1.4 ? 1 : 0) : 0;
        return <div key={j} style={{opacity: Math.min(1, kr * 1.5), transform: `translateX(${(1 - kr) * -40 + shake}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 900, fontSize: 50, color: INK, marginBottom: 14}}>
            <span style={{position: 'relative'}}>{r.label}
              {mk && mk.type === 'x' ? <span style={{position: 'absolute', left: -6, top: '50%', height: 8, width: `${km * 106}%`, background: RED, borderRadius: 4}} /> : null}</span>
            {mk && mk.type !== 'x' ? <span style={{background: RED, color: '#fff', borderRadius: 999, padding: '6px 22px', fontSize: 40, transform: `scale(${0.6 + 0.4 * pop(mk.s)}) rotate(-4deg)`, display: 'inline-block'}}>진짜 원인!</span> : mk ? <svg viewBox="0 0 100 100" width={70} height={70}>{mk.type === 'x'
              ? <path d="M18 18 L82 82 M82 18 L18 82" stroke={RED} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - km} fill="none" />
              : null}</svg> : <span style={{fontSize: 44, color: col}}>{Math.round(v * 100)}%</span>}
          </div>
          <div style={{height: 46, borderRadius: 23, background: '#EEF1F6', overflow: 'hidden'}}>
            <div style={{width: `${v * 100}%`, height: '100%', borderRadius: 23, background: col}} /></div>
        </div>; })}
    </div>);
  }

  if (e.k === 'm_burst') {
    // center stamp + subject chips flying out to a ring
    const kc = t >= e.title.s ? pop(e.title.s) : 0;
    return wrap(<div style={{position: 'relative', height: 900}}>
      {e.items.map((it: any, j: number) => { const ki = t >= it.s ? pop(it.s) : 0, a = -Math.PI / 2 + (j / e.items.length) * Math.PI * 2;
        const x = 540 + Math.cos(a) * 330 * ki, y = 440 + Math.sin(a) * 330 * ki;
        return <div key={j} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * ki})`, opacity: Math.min(1, ki * 2),
          background: '#fff', border: `4px solid ${BLUE}`, color: BLUE, borderRadius: 999, padding: '14px 34px', fontWeight: 900, fontSize: 50, whiteSpace: 'nowrap', boxShadow: '0 10px 26px rgba(20,30,60,0.14)'}}>{it.text}</div>; })}
      <div style={{position: 'absolute', left: 540, top: 440, transform: `translate(-50%, -50%) scale(${t >= e.title.s ? Math.min(1.1, 2.2 - 1.2 * kc) : 0}) rotate(-6deg)`, opacity: Math.min(1, kc * 2),
        background: RED, color: '#fff', borderRadius: 30, padding: '30px 46px', fontFamily: G, fontWeight: 800, fontSize: 88, whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(224,71,62,0.35)'}}>{e.title.text}</div>
    </div>);
  }

  if (e.k === 'm_steps') {
    // numbered flow (vertical or horizontal), arrow grows between steps, optional final pill
    const hz = e.dir === 'h';
    const items = e.items.filter((it: any) => t >= it.s);
    return wrap(<div style={{display: 'flex', flexDirection: hz ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: 0, margin: '0 40px'}}>
      {items.map((it: any, j: number) => { const ki = pop(it.s), hot = j === items.length - 1;
        return <React.Fragment key={j}>
          {j ? <div style={{width: hz ? 70 * ki : 8, height: hz ? 8 : 64 * ki, background: MUTE, borderRadius: 4, position: 'relative', margin: hz ? '0 6px' : '6px 0'}}>
            <div style={{position: 'absolute', ...(hz ? {right: -10, top: -12, borderTop: '16px solid transparent', borderBottom: '16px solid transparent', borderLeft: `22px solid ${MUTE}`} : {left: -12, bottom: -10, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${MUTE}`}), width: 0, height: 0}} /></div> : null}
          <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: Math.min(1, ki * 1.6), transform: `scale(${0.6 + 0.4 * ki})`, background: hot ? BLUE : '#fff', color: hot ? '#fff' : INK,
            border: `4px solid ${hot ? BLUE : LINE}`, borderRadius: 24, padding: hz ? '22px 28px' : '22px 40px', boxShadow: hot && !e.clean ? '0 14px 36px rgba(35,82,232,0.3)' : 'none', minWidth: hz ? 0 : 640}}>
            {e.num !== false ? <div style={{width: 64, height: 64, borderRadius: '50%', background: hot ? '#fff' : BLUE, color: hot ? BLUE : '#fff', fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{j + 1}</div> : null}
            <div style={{fontWeight: 900, fontSize: hz ? 54 : 56, letterSpacing: e.clean ? 1.5 : -1, whiteSpace: 'nowrap'}}>{it.text}</div>
          </div></React.Fragment>; })}
      {e.last && t >= e.last.s ? <div style={{marginTop: hz ? 0 : 40, opacity: Math.min(1, pop(e.last.s) * 1.6), transform: `scale(${0.6 + 0.4 * pop(e.last.s)}) rotate(-4deg)`,
        fontFamily: G, fontWeight: 800, fontSize: 72, color: RED, border: `6px solid ${RED}`, borderRadius: 18, padding: '10px 34px', background: '#fff'}}>{e.last.text}</div> : null}
    </div>);
  }

  if (e.k === 'm_note') {
    // Q/A notebook: headers, typed rows, fold the answer half behind, then flip to show answers; speech bubbles
    const W = e.w ?? 960, H = e.h ?? 520, half = W / 2;
    const fp = e.fold != null ? cl((t - e.fold) / 0.7) : 0, fe = 1 - Math.pow(1 - fp, 3);
    const flp = e.flip != null ? cl((t - e.flip) / 0.6) : 0, fl = 1 - Math.pow(1 - flp, 3);
    const shift = (half / 2) * fe;   // folded strip recentres
    const page = (side: 'q' | 'a') => <div style={{position: 'absolute', inset: 0, background: side === 'q' ? '#FFFDF6' : '#F6FAFF', padding: '28px 30px',
      backgroundImage: 'repeating-linear-gradient(transparent 0 66px, rgba(35,82,232,0.12) 66px 69px)', backgroundPositionY: 96}}>
      <div style={{display: 'inline-block', background: side === 'q' ? INK : BLUE, color: '#fff', fontWeight: 900, fontSize: 40, padding: '6px 22px', borderRadius: 10}}>{side === 'q' ? e.qh : e.ah}</div>
      <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 30}}>
        {e.rows.map((r: any, j: number) => <div key={j} style={{fontFamily: DISPLAY.hand, fontSize: e.fs ?? 76, lineHeight: 1.1, whiteSpace: 'pre-line', color: side === 'q' ? INK : BLUE, minHeight: 60}}>
          {side === 'q' ? type(r.q, t, r.qs, r.qd) : type(r.a, t, r.as, r.ad)}</div>)}
      </div></div>;
    // during flip the strip turns 180°: front = question half, back = answer half
    const showAns = fl > 0.5;
    const strip = fe >= 1 && e.flip != null;
    const bub = (e.bubbles ?? []).filter((b: any) => t >= b.s).pop(), kb = bub ? pop(bub.s) : 0;
    return wrap(<div style={{position: 'relative', height: H + 260}}>
      <div style={{position: 'absolute', left: (1080 - W) / 2 + shift, top: 0, width: W, height: H, perspective: 2200}}>
        {strip ? <div style={{position: 'absolute', left: 0, top: 0, width: half, height: H, borderRadius: 20, overflow: 'hidden', ...card, transform: `rotateY(${fl * 180}deg) scaleX(${showAns ? -1 : 1})`}}>
            {page(showAns ? 'a' : 'q')}</div>
          : <>
            <div style={{position: 'absolute', left: 0, top: 0, width: half, height: H, overflow: 'hidden', borderRadius: '20px 0 0 20px', border: `3px solid ${LINE}`, boxShadow: '0 16px 44px rgba(20,30,60,0.14)'}}>{page('q')}</div>
            <div style={{position: 'absolute', left: half, top: 0, width: half, height: H, transformOrigin: '0 50%', transform: `rotateY(${-178 * fe}deg)`, transformStyle: 'preserve-3d'}}>
              <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '0 20px 20px 0', border: `3px solid ${LINE}`, backfaceVisibility: 'hidden', boxShadow: `0 16px 44px rgba(20,30,60,${0.14 + 0.2 * Math.sin(fe * Math.PI)})`}}>{page('a')}
                <div style={{position: 'absolute', inset: 0, background: `rgba(10,20,40,${0.35 * fe})`}} /></div>
              <div style={{position: 'absolute', inset: 0, borderRadius: '20px 0 0 20px', background: '#EDEFF4', transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', border: `3px solid ${LINE}`}} />
            </div>
            <div style={{position: 'absolute', left: half - 2, top: -10, width: 4, height: H + 20, backgroundImage: `repeating-linear-gradient(${MUTE} 0 16px, transparent 16px 28px)`, opacity: 1 - fe}} />
          </>}
      </div>
      {e.fold != null && t >= e.fold - 0.2 && t < e.fold + 1.2 ? <div style={{position: 'absolute', left: 540 + 140, top: -70, fontFamily: G, fontWeight: 800, fontSize: 60, color: RED,
        opacity: cl((t - e.fold + 0.2) / 0.2) * cl((e.fold + 1.2 - t) / 0.3), transform: 'rotate(-8deg)'}}>딱! 접기</div> : null}
      {bub ? <div style={{position: 'absolute', left: 0, right: 0, top: H + 50, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: Math.min(1, kb * 1.6), transform: `scale(${0.7 + 0.3 * kb})`}}>
        <Emo n={bub.emoji ?? 'handmouth'} z={110} />
        <div style={{position: 'relative', background: bub.c === 'q' ? INK : BLUE, color: '#fff', borderRadius: 30, padding: '20px 36px', fontWeight: 900, fontSize: 48, whiteSpace: 'nowrap'}}>
          {rows(bub.text, '#FFD84D')}<div style={{position: 'absolute', left: -18, top: '50%', marginTop: -16, borderTop: '16px solid transparent', borderBottom: '16px solid transparent', borderRight: `22px solid ${bub.c === 'q' ? INK : BLUE}`}} /></div>
      </div> : null}
    </div>);
  }

  if (e.k === 'm_vs') {
    // two columns: bad way (red ✕) vs good way (blue ○); each column header, emoji, verdict
    return wrap(<div style={{display: 'flex', gap: 30, margin: '0 50px'}}>
      {e.cols.map((c: any, j: number) => { const kc = t >= c.s ? pop(c.s) : 0, kv = t >= c.vs ? pop(c.vs) : 0, col = c.good ? BLUE : RED;
        const dim = c.good ? 1 : (e.cols[1] && t >= e.cols[1].s ? 0.55 : 1);
        return <div key={j} style={{flex: 1, ...card, borderColor: kv ? col : LINE, borderWidth: 5, padding: '34px 20px 36px', textAlign: 'center', opacity: Math.min(1, kc * 1.6) * dim, transform: `translateY(${(1 - kc) * 60}px) scale(${c.good && kv ? 1 + 0.04 * kv : 1})`}}>
          <Emo n={c.emoji} z={150} k={kc} />
          <div style={{fontWeight: 900, fontSize: 52, color: INK, marginTop: 16, letterSpacing: -1}}>{rows(c.title, col)}</div>
          <div style={{marginTop: 30, opacity: Math.min(1, kv * 1.6), transform: `scale(${0.6 + 0.4 * kv})`}}>
            <svg viewBox="0 0 100 100" width={110} height={110}>{c.good ? <circle cx={50} cy={50} r={36} stroke={col} strokeWidth={12} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl((t - c.vs) / 0.4)} />
              : <path d="M18 18 L82 82 M82 18 L18 82" stroke={col} strokeWidth={12} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl((t - c.vs) / 0.4)} />}</svg>
            <div style={{fontWeight: 900, fontSize: 46, color: col, marginTop: 8}}>{rows(c.verdict, INK)}</div></div>
        </div>; })}
    </div>);
  }

  if (e.k === 'm_flash') {
    // flashcards that flip (front → back) on cue
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
      {e.cards.filter((c: any) => t >= c.s).map((c: any, j: number) => { const kc = pop(c.s), fp = cl((t - c.flip) / 0.5), back = fp > 0.5;
        return <div key={j} style={{display: 'flex', alignItems: 'center', gap: 24, opacity: Math.min(1, kc * 1.6), transform: `translateX(${(1 - kc) * (j % 2 ? 200 : -200)}px)`}}>
          {c.tag ? <div style={{width: 210, textAlign: 'right', fontWeight: 900, fontSize: 40, color: MUTE}}>{c.tag}</div> : null}
          <div style={{perspective: 1600}}>
            <div style={{width: 560, height: 210, ...card, borderColor: back ? BLUE : INK, borderWidth: 5, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `rotateX(${fp * 180}deg) scaleY(${back ? -1 : 1})`, background: back ? '#EEF3FF' : '#fff'}}>
              <div style={{fontFamily: back === c.backSerif ? 'Georgia, serif' : undefined, fontWeight: back === c.backSerif ? 400 : 900, fontSize: 84, color: back ? BLUE : INK}}>{back ? c.back : c.front}</div>
            </div></div></div>; })}
    </div>);
  }

  if (e.k === 'm_speed') {
    // speedometer: needle low while writing (pencil), swings high when speaking (mouth)
    const sw = e.fast != null ? cl((t - e.fast) / 0.8) : 0, ease = 1 - Math.pow(1 - sw, 3);
    const ang = -70 + 130 * ease + Math.sin(t * 20) * 2 * sw;
    const ks = t >= e.fast ? pop(e.fast) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative', width: 640, height: 360}}>
        <svg viewBox="0 0 640 360" width={640} height={360}>
          <path d="M60 330 A260 260 0 0 1 580 330" fill="none" stroke="#EEF1F6" strokeWidth={50} />
          <path d="M60 330 A260 260 0 0 1 580 330" fill="none" stroke={BLUE} strokeWidth={50} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - (0.15 + 0.75 * ease)} />
          <g transform={`rotate(${ang} 320 330)`}><path d="M308 330 L320 110 L332 330 Z" fill={INK} /></g><circle cx={320} cy={330} r={26} fill={INK} />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: G, fontWeight: 800, fontSize: 64, color: sw ? RED : MUTE}}>{sw ? '속도 UP!' : ''}</div>
      </div>
      <div style={{display: 'flex', gap: 40, marginTop: 30}}>
        {[{n: 'nerd', l: '✏️ 쓰면서', on: !sw}, {n: 'handmouth', l: '🗣 말로 뱉기', on: sw > 0}].map((b, j) => <div key={j} style={{display: 'flex', alignItems: 'center', gap: 14, ...card,
          padding: '16px 30px', borderColor: b.on ? (j ? RED : BLUE) : LINE, borderWidth: 5, opacity: j && !ks ? 0.25 : b.on ? 1 : 0.5, transform: `scale(${j ? 0.9 + 0.1 * Math.min(1, ks) : 1})`}}>
          <span style={{fontWeight: 900, fontSize: 48, color: INK}}>{b.l}</span></div>)}
      </div>
    </div>);
  }

  if (e.k === 'm_cal') {
    // 7-day strip: circles drawn on day 1, 3, 7 with what-to-do labels; then everything flows into long-term memory box
    const days = [1, 2, 3, 4, 5, 6, 7], ltm = e.ltm != null && t >= e.ltm ? pop(e.ltm) : 0;
    const big = e.big != null && t >= e.big ? pop(e.big) : 0;
    return wrap(<div style={{position: 'relative', height: 900}}>
      <div style={{textAlign: 'center', fontFamily: G, fontWeight: 800, fontSize: 120, color: INK, letterSpacing: 4, opacity: Math.min(1, big * 1.5), transform: `scale(${0.6 + 0.4 * big})`}}>
        복습 <span style={{color: RED}}>1·3·7</span></div>
      <div style={{position: 'absolute', left: 50, right: 50, top: 210, display: 'flex', gap: 14}}>
        {days.map((d, j) => { const hit = (e.hits ?? []).find((h: any) => h.d === d), kh = hit && t >= hit.s ? cl((t - hit.s) / 0.4) : 0, kp = hit && t >= hit.s ? pop(hit.s) : 0;
          return <div key={j} style={{flex: 1, position: 'relative'}}>
            <div style={{height: 150, ...card, borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: kh ? '#EEF3FF' : '#fff', transform: `scale(${1 + 0.12 * Math.sin(kp * Math.PI)})`}}>
              <div style={{fontWeight: 700, fontSize: 26, color: MUTE}}>DAY</div><div style={{fontWeight: 900, fontSize: 64, color: kh ? BLUE : '#C5CBD6'}}>{d}</div></div>
            {hit ? <svg style={{position: 'absolute', left: -16, top: -16, overflow: 'visible'}} width={150} height={182}><ellipse cx={75} cy={91} rx={74} ry={92} fill="none" stroke={RED} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kh} strokeLinecap="round" /></svg> : null}
            {hit && t >= hit.s ? <div style={{position: 'absolute', left: '50%', top: 196, transform: `translateX(-50%) scale(${0.6 + 0.4 * kp})`, transformOrigin: '50% 0', opacity: Math.min(1, kp * 1.6),
              background: hit.c === 'end' ? INK : BLUE, color: '#fff', borderRadius: 16, padding: '12px 18px', fontWeight: 900, fontSize: 34, lineHeight: 1.2, textAlign: 'center', whiteSpace: 'nowrap'}}>{rows(hit.label, '#FFD84D')}</div> : null}
          </div>; })}
      </div>
      {ltm ? <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, ltm * 1.6)}}>
        <div style={{width: 10, height: 70 * Math.min(1, ltm), background: BLUE, borderRadius: 5}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 20, background: BLUE, color: '#fff', borderRadius: 26, padding: '22px 46px', transform: `scale(${0.6 + 0.4 * ltm})`, boxShadow: '0 16px 40px rgba(35,82,232,0.35)'}}>
          <Emo n="sparkles" z={90} /><span style={{fontFamily: G, fontWeight: 800, fontSize: 76}}>장기 기억 저장!</span></div></div> : null}
    </div>);
  }

  if (e.k === 'm_comment') {
    // Instagram-like comment row typing the keyword
    const kc = pop(e.s);
    return wrap(<div style={{margin: '0 70px', ...card, padding: '26px 32px', display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${0.85 + 0.15 * kc})`}}>
      <Img src={staticFile(e.avatar ?? 'nouve_avatar.png')} style={{width: 80, height: 80, borderRadius: '50%', flexShrink: 0}} />
      <div style={{flex: 1}}><div style={{fontWeight: 700, fontSize: 30, color: MUTE}}>댓글 달기...</div>
        <div style={{fontWeight: 900, fontSize: 56, color: INK}}>{type(e.text, t, e.ts, 0.6)}<span style={{opacity: Math.floor(t * 2.5) % 2 ? 0 : 1, color: BLUE}}>|</span></div></div>
      <div style={{fontWeight: 900, fontSize: 40, color: t >= e.ts + 0.8 ? '#0095F6' : '#B9D9F5'}}>게시</div>
    </div>);
  }
  if (e.k === 'm_fog') {
    // sentence where unknown words are grey blobs; question tags pop over them; optional verdict stamp
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.label ? <div style={{fontWeight: 900, fontSize: 44, color: MUTE, marginBottom: 26}}>{e.label}</div> : null}
      <div style={{...card, margin: '0 50px', padding: '90px 40px 50px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 22, rowGap: 80}}>
        {e.words.map((w: any, j: number) => { const kq = w.q && t >= w.q.s ? pop(w.q.s) : 0;
          return <div key={j} style={{position: 'relative'}}>
            {w.fog ? <div style={{width: w.w ?? 200, height: 78, borderRadius: 14, background: 'repeating-linear-gradient(-45deg, #D5DAE4 0 14px, #E4E8F0 14px 28px)', marginTop: 10}} />
              : <span style={{fontFamily: 'Georgia, serif', fontSize: 76, color: INK, padding: '0 6px', borderRadius: 8, background: w.mark && kq ? (w.q?.c === 'r' ? 'rgba(255,150,150,0.4)' : 'rgba(255,222,0,0.55)') : 'transparent',
                  textDecoration: w.mark ? 'underline' : 'none', textDecorationStyle: 'wavy', textDecorationColor: w.q?.c === 'r' ? RED : BLUE, textUnderlineOffset: 12}}>{w.t}</span>}
            {w.q ? <div style={{position: 'absolute', left: '50%', bottom: '100%', transform: `translate(-50%, -6px) scale(${0.5 + 0.5 * kq})`, opacity: Math.min(1, kq * 2), whiteSpace: 'nowrap',
              background: w.q.c === 'r' ? RED : BLUE, color: '#fff', fontWeight: 900, fontSize: 34, padding: '4px 16px', borderRadius: 10}}>{w.q.text}</div> : null}
          </div>; })}
      </div>
      {e.stamp && t >= e.stamp.s ? <div style={{marginTop: 44, transform: `scale(${Math.min(1.1, 2 - pop(e.stamp.s))}) rotate(-5deg)`, opacity: Math.min(1, pop(e.stamp.s) * 2), border: `7px solid ${RED}`, color: RED,
        borderRadius: 18, padding: '8px 36px', fontFamily: G, fontWeight: 800, fontSize: 78, background: '#fff'}}>{e.stamp.text}</div> : null}
    </div>);
  }

  if (e.k === 'm_count') {
    // workbook + big counter rolling up to n
    const p = cl((t - (e.cs ?? e.s)) / (e.cd ?? 1.2)), v = Math.round((1 - Math.pow(1 - p, 3)) * e.n);
    const kb = e.book && t >= e.book.s ? pop(e.book.s) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontWeight: 900, fontSize: 48, color: MUTE}}>{e.label}</div>
      <div style={{fontFamily: G, fontWeight: 800, fontSize: 250, color: BLUE, lineHeight: 1.05, letterSpacing: -6}}>{v}<span style={{fontSize: 110, color: INK}}>{e.unit}</span></div>
      {e.sub ? <div style={{fontWeight: 900, fontSize: 52, color: INK, opacity: cl((t - e.sub.s) / 0.3)}}>{rows(e.sub.text, RED)}</div> : null}
      {e.book && t >= e.book.s ? <div style={{marginTop: 46, display: 'flex', alignItems: 'center', gap: 30, opacity: Math.min(1, kb * 1.6), transform: `translateY(${(1 - kb) * 60}px) rotate(${-3 + 3 * kb}deg)`}}>
        <div style={{width: 250, height: 330, borderRadius: '8px 22px 22px 8px', background: `linear-gradient(90deg, #1B3FB8 0 22px, ${BLUE} 22px)`, boxShadow: '0 18px 40px rgba(20,30,60,0.3)', color: '#fff', padding: '40px 20px 0 44px'}}>
          <div style={{fontWeight: 900, fontSize: 52, lineHeight: 1.15}}>{rows(e.book.title, '#FFD84D')}</div>
          <div style={{marginTop: 30, background: '#fff', color: BLUE, display: 'inline-block', fontWeight: 900, fontSize: 30, padding: '4px 14px', borderRadius: 8}}>{e.book.tag}</div></div>
        <div style={{fontWeight: 900, fontSize: 54, color: INK, lineHeight: 1.3}}>{rows(e.book.text, BLUE)}</div>
      </div> : null}
    </div>);
  }

  if (e.k === 'm_cross') {
    // 해설지 (left) vs English (right): chunks; focus moves left → right; chunk links + thought bubbles
    const side = e.right != null && t >= e.right ? 1 : 0, ks = e.right != null ? cl((t - e.right) / 0.4) : 0;
    const th = (e.thoughts ?? []).filter((q: any) => t >= q.s).pop(), kt = th ? pop(th.s) : 0;
    const col = (lang: 'ko' | 'en', on: boolean) => <div style={{flex: 1, ...card, padding: '26px 22px', borderColor: on ? BLUE : LINE, borderWidth: 5, opacity: on ? 1 : 0.45, transform: `scale(${on ? 1 : 0.96})`}}>
      <div style={{display: 'inline-block', background: lang === 'ko' ? INK : BLUE, color: '#fff', fontWeight: 900, fontSize: 36, padding: '4px 18px', borderRadius: 10, marginBottom: 20}}>{lang === 'ko' ? '해설지' : '영어 문장'}</div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
        {e.chunks.map((c: any, j: number) => { const hl = th && th.i?.includes(j);
          return <div key={j} style={{fontFamily: lang === 'en' ? 'Georgia, serif' : undefined, fontWeight: lang === 'en' ? 400 : 800, fontSize: lang === 'en' ? 60 : 54, color: INK, padding: '4px 10px', borderRadius: 10,
            background: hl && on ? (th.c === 'r' ? 'rgba(255,150,150,0.45)' : 'rgba(255,222,0,0.6)') : 'transparent', borderBottom: `3px dashed ${LINE}`}}>{lang === 'en' ? c.en : c.ko}</div>; })}
      </div></div>;
    return wrap(<div style={{position: 'relative'}}>
      <div style={{display: 'flex', gap: 22, margin: '0 36px', alignItems: 'stretch'}}>{col('ko', !side || ks < 1)}{col('en', side > 0)}</div>
      <div style={{position: 'absolute', left: '50%', top: 300, transform: `translate(-50%, 0) scale(${0.7 + 0.3 * Math.abs(Math.sin(t * 3))})`, width: 84, height: 84, borderRadius: '50%', background: '#fff', border: `4px solid ${BLUE}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 46, color: BLUE}}>⇄</div>
      {e.order ? <div style={{display: 'flex', justifyContent: 'center', gap: 16, marginTop: 34}}>{e.order.filter((o: any) => t >= o.s).map((o: any, j: number) =>
        <div key={j} style={{fontWeight: 900, fontSize: 44, color: '#fff', background: j ? BLUE : INK, borderRadius: 999, padding: '10px 30px', transform: `scale(${0.6 + 0.4 * pop(o.s)})`}}>{o.text}</div>)}</div> : null}
      {th ? <div style={{position: 'absolute', left: 0, right: 0, top: e.thoughtY ?? 740, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: Math.min(1, kt * 1.6), transform: `scale(${0.7 + 0.3 * kt})`}}>
        <Emo n={th.emoji ?? 'thinking'} z={110} /><div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 40, padding: '16px 36px', fontWeight: 900, fontSize: 52, color: INK}}>{rows(th.text, BLUE)}</div></div> : null}
    </div>);
  }

  if (e.k === 'm_loop') {
    // circular arrow spinning, lap counter with checks; tags (가볍게 / 빠르게 / 여러 번)
    const laps = (e.laps ?? []).filter((l: number) => t >= l).length, spin = (t - e.s) * (e.rps ?? 1.2) * 360;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{display: 'flex', gap: 18}}>{(e.tags ?? []).filter((g: any) => t >= g.s).map((g: any, j: number) => <div key={j} style={{fontWeight: 900, fontSize: 52, color: j === 1 ? '#fff' : INK, background: j === 1 ? RED : '#fff',
        border: `4px solid ${j === 1 ? RED : INK}`, borderRadius: 999, padding: '10px 30px', transform: `scale(${0.6 + 0.4 * pop(g.s)})`}}>{g.text}</div>)}</div>
      <div style={{position: 'relative', width: 420, height: 420, marginTop: 40}}>
        <svg viewBox="0 0 200 200" width={420} height={420} style={{transform: `rotate(${spin}deg)`}}>
          <path d="M100 20 A80 80 0 1 1 30 62" fill="none" stroke={BLUE} strokeWidth={16} strokeLinecap="round" />
          <path d="M14 48 L30 66 L48 52" fill="none" stroke={BLUE} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: G, fontWeight: 800, fontSize: 150, color: INK}}>×{Math.max(1, laps)}</div>
      </div>
      <div style={{display: 'flex', gap: 24, marginTop: 30}}>{[0, 1, 2].map((j) => <div key={j} style={{width: 90, height: 90, borderRadius: '50%', border: `6px solid ${j < laps ? BLUE : LINE}`, background: j < laps ? BLUE : '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 54, fontWeight: 900, transform: `scale(${j < laps ? 1 + 0.15 * Math.sin(cl((t - e.laps[j]) / 0.3) * Math.PI) : 1})`}}>{j < laps ? '✓' : ''}</div>)}</div>
      {e.sub && t >= e.sub.s ? <div style={{marginTop: 30, fontWeight: 900, fontSize: 56, color: INK, opacity: Math.min(1, pop(e.sub.s) * 1.6)}}>{rows(e.sub.text, RED)}</div> : null}
    </div>);
  }

  if (e.k === 'm_merge') {
    // two pills slide in from both sides and merge into one result card
    const m = e.join != null ? cl((t - e.join) / 0.6) : 0, me = 1 - Math.pow(1 - m, 3), kr = e.res && t >= e.res.s ? pop(e.res.s) : 0;
    const pill = (txt: string, s: number, dir: number, c: string) => { const kp = t >= s ? pop(s) : 0;
      return <div style={{position: 'absolute', top: 0, left: '50%', transform: `translateX(calc(-50% + ${dir * (260 * (1 - me) + (1 - kp) * 400)}px)) scale(${1 - 0.1 * me})`, opacity: Math.min(1, kp * 2),
        background: c, color: '#fff', fontWeight: 900, fontSize: 70, borderRadius: 999, padding: '22px 56px', whiteSpace: 'nowrap', boxShadow: '0 14px 34px rgba(20,30,60,0.22)'}}>{txt}</div>; };
    return wrap(<div style={{position: 'relative', height: 820}}>
      {e.title ? <div style={{position: 'absolute', top: -10, left: 0, right: 0, textAlign: 'center', fontWeight: 900, fontSize: 50, color: MUTE}}>{e.title}</div> : null}
      <div style={{position: 'absolute', top: 110, left: 0, right: 0, height: 140, opacity: 1 - cl((m - 0.85) / 0.15)}}>{pill(e.a, e.as, -1, INK)}{pill(e.b, e.bs, 1, BLUE)}
        {m < 0.85 ? <div style={{position: 'absolute', left: '50%', top: 22, transform: 'translateX(-50%)', fontFamily: G, fontWeight: 800, fontSize: 90, color: RED}}>+</div> : null}</div>
      {m > 0.8 ? <div style={{position: 'absolute', top: 100, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * cl((m - 0.8) / 0.2)})`}}>
        <div style={{background: `linear-gradient(90deg, ${INK}, ${BLUE})`, color: '#fff', fontWeight: 900, fontSize: 70, borderRadius: 999, padding: '22px 56px', whiteSpace: 'nowrap'}}>{e.ab}</div></div> : null}
      {e.x && t >= e.x.s ? <div style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', fontWeight: 900, fontSize: 54, color: MUTE, opacity: Math.min(1, pop(e.x.s) * 1.6)}}>
        <span style={{textDecoration: 'line-through', textDecorationColor: RED, textDecorationThickness: 7}}>{e.x.text}</span> <span style={{color: RED}}>✕</span></div> : null}
      {e.res && t >= e.res.s ? <div style={{position: 'absolute', top: 440, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, kr * 1.6)}}>
        <div style={{width: 10, height: 70 * Math.min(1, kr), background: BLUE, borderRadius: 5}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', border: `6px solid ${BLUE}`, borderRadius: 26, padding: '18px 40px', transform: `scale(${0.6 + 0.4 * kr})`, boxShadow: '0 16px 40px rgba(35,82,232,0.25)'}}>
          <Emo n="sparkles" z={86} /><span style={{fontFamily: G, fontWeight: 800, fontSize: 70, color: BLUE}}>{e.res.text}</span></div></div> : null}
    </div>);
  }
  if (e.k === 'm_route') {
    // level badge on top + book cards sliding in one by one; each card: coloured spine, title, tag chips
    const kb = pop(e.s);
    const books = e.books.filter((b: any) => t >= b.s);
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${0.6 + 0.4 * kb})`, background: e.c === 'r' ? RED : BLUE, color: '#fff', borderRadius: 999, padding: '14px 44px', fontFamily: G, fontWeight: 800, fontSize: 70}}>
        {e.badge}</div>
      {e.sub ? <div style={{marginTop: 18, fontWeight: 900, fontSize: 46, color: INK, opacity: cl((t - e.sub.s) / 0.3)}}>{rows(e.sub.text, RED)}</div> : null}
      <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 26, width: 900}}>
        {books.map((b: any, j: number) => { const kk = pop(b.s), last = j === books.length - 1;
          return <div key={j} style={{display: 'flex', alignItems: 'stretch', ...card, overflow: 'hidden', opacity: Math.min(1, kk * 1.6) * (last || !e.dim ? 1 : 0.5), transform: `translateX(${(1 - kk) * 300}px)`}}>
            {b.img ? <div style={{width: 170, background: '#F2F4F8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14}}>
              <Img src={staticFile(b.img)} style={{width: 142, borderRadius: 6, boxShadow: '0 6px 16px rgba(0,0,0,0.25)', transform: `rotate(${-4 * (1 - kk)}deg)`}} /></div>
            : <div style={{width: 120, background: b.col ?? BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 40, writingMode: 'vertical-rl', letterSpacing: 6}}>{b.icon ?? ''}</div>}
            <div style={{flex: 1, padding: '22px 30px'}}>
              {b.name ? <div style={{fontWeight: 800, fontSize: 30, color: MUTE, marginBottom: 4}}>{b.name}</div> : null}
              <div style={{fontWeight: 900, fontSize: last ? 56 : 48, color: INK, letterSpacing: -1}}>{rows(b.title, BLUE)}</div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12}}>{(b.tags ?? []).filter((g: any) => t >= g.s).map((g: any, i: number) =>
                <div key={i} style={{fontWeight: 900, fontSize: 36, color: g.c === 'r' ? '#fff' : BLUE, background: g.c === 'r' ? RED : '#E3EBFF', borderRadius: 999, padding: '6px 20px', transform: `scale(${0.6 + 0.4 * pop(g.s)})`}}>{g.text}</div>)}</div>
            </div></div>; })}
      </div>
    </div>);
  }

  if (e.k === 'm_graph') {
    // score line rising with a big arrow; labels at the end
    const p = cl((t - (e.gs ?? e.s)) / (e.gd ?? 1.4)), pe = 1 - Math.pow(1 - p, 3);
    const pts = [[60, 470], [220, 430], [380, 380], [540, 260], [700, 150], [860, 60]];
    const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative', width: 920, height: 540, ...card, padding: 0}}>
        <svg viewBox="0 0 920 540" width={920} height={540}>
          {[120, 240, 360, 480].map((y) => <line key={y} x1={40} x2={900} y1={y} y2={y} stroke="#EEF1F6" strokeWidth={3} />)}
          <path d={d} fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pe} />
          {pe > 0.97 ? <path d="M820 70 L870 52 L852 102" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /> : null}
        </svg>
        {(e.labels ?? []).filter((l: any) => t >= l.s).map((l: any, j: number) => <div key={j} style={{position: 'absolute', left: l.x, top: l.y, transform: `scale(${0.6 + 0.4 * pop(l.s)})`, background: j ? BLUE : INK, color: '#fff',
          borderRadius: 14, padding: '8px 22px', fontWeight: 900, fontSize: 44, whiteSpace: 'nowrap'}}>{l.text}</div>)}
      </div>
      {e.emoji ? <div style={{marginTop: -60, marginLeft: 700}}><Emo n={e.emoji.n} z={150} k={t >= e.emoji.s ? pop(e.emoji.s) : 0} /></div> : null}
    </div>);
  }

  if (e.k === 'm_types') {
    // exam-type chips in a grid; scanner sweeps; the weak ones get a red flag
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head ? <div style={{fontWeight: 900, fontSize: 52, color: INK, marginBottom: 30}}>{rows(e.head, BLUE)}</div> : null}
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, width: 900}}>
        {e.items.map((it: any, j: number) => { const ki = t >= it.s ? pop(it.s) : 0, weak = it.weak != null && t >= it.weak, kw = weak ? pop(it.weak) : 0;
          return <div key={j} style={{position: 'relative', height: 170, ...card, borderColor: weak ? RED : LINE, borderWidth: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: G, fontWeight: 800, fontSize: 72, color: weak ? RED : INK, opacity: Math.min(1, ki * 1.6), transform: `scale(${(0.6 + 0.4 * ki) * (1 + 0.06 * Math.sin(kw * Math.PI))})`, background: weak ? '#FDE7E5' : '#fff'}}>
            {it.text}
            {weak ? <div style={{position: 'absolute', right: -14, top: -24, background: RED, color: '#fff', fontWeight: 900, fontSize: 32, padding: '6px 16px', borderRadius: 10, transform: `rotate(8deg) scale(${kw})`}}>약점!</div> : null}
          </div>; })}
      </div>
      {e.foot && t >= e.foot.s ? <div style={{marginTop: 36, display: 'flex', alignItems: 'center', gap: 16, opacity: Math.min(1, pop(e.foot.s) * 1.6), transform: `scale(${0.7 + 0.3 * pop(e.foot.s)})`}}>
        {e.foot.emoji ? <Emo n={e.foot.emoji} z={100} /> : null}<div style={{background: INK, color: '#fff', borderRadius: 20, padding: '14px 34px', fontWeight: 900, fontSize: 50}}>{rows(e.foot.text, '#FFD84D')}</div></div> : null}
    </div>);
  }
  if (e.k === 'm_snote') {
    // 구문 패턴 노트: 예문 (S/V/C chunks + the word I tripped on) / 의식법 / 해석법 / 복습 주기
    const ch = e.chunk != null && t >= e.chunk, kc = ch ? pop(e.chunk) : 0;
    const CC: any = {S: ['rgba(255,216,77,0.6)', '#B98900'], V: ['rgba(255,140,130,0.45)', RED], C: ['', BLUE], O: ['', BLUE]};
    const bad = e.bad != null && t >= e.bad;
    const row = (r: any, j: number) => t < r.s ? null : <div key={j} style={{display: 'flex', alignItems: 'flex-start', gap: 18, marginTop: 18, opacity: Math.min(1, pop(r.s) * 1.6), transform: `translateY(${(1 - pop(r.s)) * 30}px)`}}>
      <div style={{flex: 'none', background: r.c === 'r' ? RED : BLUE, color: '#fff', fontWeight: 900, fontSize: 32, borderRadius: 12, padding: '6px 16px'}}>{r.tag}</div>
      <div style={{fontWeight: 800, fontSize: 38, color: INK, lineHeight: 1.35, letterSpacing: -0.5}}>{rows(r.text, r.c === 'r' ? RED : BLUE)}</div></div>;
    return wrap(<div style={{position: 'relative', width: 940, ...card, padding: '30px 40px 34px', backgroundImage: 'repeating-linear-gradient(#fff 0 58px, #EEF2F8 58px 60px)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{background: INK, color: '#FFD84D', fontWeight: 900, fontSize: 38, borderRadius: 12, padding: '6px 20px'}}>★ 나만의 구문 패턴 노트</div>
        {e.cycle && t >= e.cycle.s ? <div style={{marginLeft: 'auto', border: `4px solid ${RED}`, color: RED, fontWeight: 900, fontSize: 32, borderRadius: 12, padding: '2px 14px', transform: `rotate(-6deg) scale(${pop(e.cycle.s)})`}}>{e.cycle.text}</div> : null}
      </div>
      <div style={{marginTop: 22, display: 'flex', alignItems: 'flex-start', gap: 18}}>
        <div style={{flex: 'none', background: INK, color: '#fff', fontWeight: 900, fontSize: 32, borderRadius: 12, padding: '6px 16px', marginTop: 10}}>예문</div>
        <div style={{fontFamily: DISPLAY.serif ?? 'serif', fontSize: 50, lineHeight: 1.75, color: INK}}>
          {e.chunks.map((c: any, j: number) => <span key={j} style={{position: 'relative', borderRadius: 8, padding: '2px 4px', marginRight: 6, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
            {c.w.map((w: any, i: number) => <span key={i} style={w.bad && bad ? {color: RED, textDecoration: 'underline wavy', textDecorationColor: RED, textDecorationThickness: 3, textUnderlineOffset: 10} : {}}>{(i ? ' ' : '') + w.t}</span>)}
            {ch && c.g ? <span style={{display: 'inline-block', marginLeft: 8, verticalAlign: 'middle', fontFamily: G, fontWeight: 900, fontSize: 26, lineHeight: 1, color: '#fff', background: CC[c.g][1], borderRadius: 8, padding: '5px 9px', transform: `scale(${kc})`}}>{c.g}</span> : null}
          </span>)}
        </div>
      </div>
      {e.badNote && bad ? <div style={{marginTop: 4, marginLeft: 112, display: 'inline-block', background: '#FDE7E5', color: RED, fontWeight: 900, fontSize: 34, borderRadius: 12, padding: '6px 18px', transform: `scale(${0.6 + 0.4 * pop(e.bad)})`, transformOrigin: '0 50%'}}>{e.badNote}</div> : null}
      <div style={{height: 3, background: LINE, margin: '22px 0 4px'}} />
      {(e.rows ?? []).map(row)}
      {e.foot && t >= e.foot.s ? <div style={{marginTop: 26, display: 'flex', gap: 14, flexWrap: 'wrap', opacity: Math.min(1, pop(e.foot.s) * 1.6)}}>
        {e.foot.items.map((f: string, i: number) => <div key={i} style={{background: '#F2F4F8', border: `2px solid ${LINE}`, color: INK, fontWeight: 800, fontSize: 32, borderRadius: 999, padding: '6px 20px'}}>{rows(f, RED)}</div>)}</div> : null}
    </div>);
  }
  if (e.k === 'm_found') {
    // 기본기 = foundation bricks: '문제 풀이' block waits greyed on top, 단어 + 해석 bricks slam in underneath, header + stamp
    const kt = t >= e.top.s ? pop(e.top.s) : 0, kh = e.head && t >= e.head.s ? pop(e.head.s) : 0, ks = e.stamp && t >= e.stamp.s ? pop(e.stamp.s) : 0;
    const brick = (b: any, j: number) => { const kb = t >= b.s ? pop(b.s) : 0, land = cl((t - b.s) / 0.25);
      return <div key={j} style={{width: 400, height: 230, borderRadius: 30, background: b.c === 'blue' ? BLUE : INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: G, fontWeight: 800, fontSize: 110, letterSpacing: -2, opacity: Math.min(1, kb * 2), transform: `translateY(${(1 - land) * -420}px) scale(${1 + 0.08 * Math.sin(cl((t - b.s - 0.25) / 0.3) * Math.PI)})`,
        boxShadow: '0 20px 40px rgba(20,30,60,0.28)'}}>{b.text}</div>; };
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative', opacity: Math.min(1, kt * 1.6) * (kh ? 0.55 : 1), transform: `scale(${0.7 + 0.3 * kt})`, border: `6px dashed ${MUTE}`, borderRadius: 30, padding: '26px 70px',
        fontFamily: G, fontWeight: 800, fontSize: 80, color: kh ? MUTE : INK, background: '#fff'}}>{e.top.text}
        {kh ? <div style={{position: 'absolute', right: -40, top: -36, background: MUTE, color: '#fff', fontWeight: 900, fontSize: 40, borderRadius: 12, padding: '6px 18px', transform: `rotate(8deg) scale(${kh})`}}>{e.top.later}</div> : null}</div>
      <div style={{fontFamily: G, fontWeight: 800, fontSize: 70, color: MUTE, margin: '14px 0'}}>▲</div>
      <div style={{display: 'flex', gap: 30}}>{e.bricks.map(brick)}</div>
      <div style={{position: 'relative', marginTop: 34, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {kh ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 120, color: INK, letterSpacing: -3, transform: `scale(${0.6 + 0.4 * kh})`}}>{rows(e.head.text, RED)}</div> : null}
        {ks ? <div style={{position: 'absolute', left: '100%', marginLeft: 26, top: 0, whiteSpace: 'nowrap', border: `7px solid ${RED}`, color: RED, fontFamily: G, fontWeight: 800, fontSize: 60, borderRadius: 18, padding: '4px 22px', background: 'rgba(255,255,255,0.9)',
          transform: `rotate(-10deg) scale(${2 - ks})`, opacity: ks}}>{e.stamp.text}</div> : null}
      </div>
    </div>);
  }

  if (e.k === 'm_tr') {
    // translation card: big serif word + memorized-meaning chips, OR serif sentence with boxed word; ✕ wrong reading (strike), note box, ○ right reading (highlighted key)
    const wipe = (s0: number, d = 0.6) => `${cl((t - s0) / d) * 100}% 100%`;
    const SER = 'Georgia, "Times New Roman", serif';
    const ap = (s: number) => { const kk = t >= s ? pop(s) : 0; return {opacity: Math.min(1, kk * 1.5), transform: `translateY(${(1 - kk) * 24}px)`}; };
    const badge = (c: string, ch: string) => <span style={{flex: 'none', background: c, color: '#fff', borderRadius: 999, width: 76, height: 56, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: G, fontWeight: 900, fontSize: 40}}>{ch}</span>;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.word ? <div style={{...ap(e.word.s), fontFamily: SER, fontWeight: 700, fontSize: 150, color: BLUE, marginTop: 40}}>{e.word.t}</div> : null}
      {e.memo ? <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 40}}>
        {t >= e.memo[0].s ? <span style={{fontFamily: G, fontWeight: 800, fontSize: 44, color: MUTE, ...ap(e.memo[0].s)}}>외운 뜻</span> : null}
        {e.memo.map((m: any, i: number) => { const kc = t >= m.s ? pop(m.s) : 0;
          return <div key={i} style={{background: '#fff', border: `3px solid ${LINE}`, borderRadius: 18, padding: '8px 30px', fontFamily: G, fontWeight: 800, fontSize: 62, color: INK, opacity: Math.min(1, kc * 1.5), transform: `scale(${0.6 + 0.4 * kc})`}}>{m.t}</div>; })}
      </div> : null}
      {e.q ? <div style={{...ap(e.q.s), marginTop: 60, fontFamily: G, fontWeight: 800, fontSize: 72, color: INK, letterSpacing: 2}}>{rows(e.q.t, RED)}</div> : null}
      {e.segs ? <div style={{...card, boxShadow: 'none', width: 960, boxSizing: 'border-box', padding: '44px 40px', fontFamily: SER, fontSize: e.fs ?? 60, lineHeight: 1.6, color: '#222', textAlign: 'center', ...ap(e.ss ?? e.s)}}>
        {e.segs.map((g: any, i: number) => {
          if (g.k === 'b') { const kb = t >= g.s ? pop(g.s) : 0;
            return <span key={i} style={{whiteSpace: 'nowrap', borderRadius: 10, padding: '0 8px', fontWeight: 700, color: kb > 0.5 ? RED : '#222', boxShadow: `inset 0 0 0 ${5 * Math.min(1, kb * 1.3)}px ${RED}`}}>{g.t}</span>; }
          return <span key={i}>{g.t}</span>; })}
      </div> : null}
      {e.wrong && t >= e.wrong.s ? <div style={{...ap(e.wrong.s), marginTop: 50, display: 'flex', alignItems: 'center', gap: 22, width: 960, boxSizing: 'border-box', padding: '0 20px'}}>
        {badge(RED, '✕')}
        <div style={{fontFamily: G, fontWeight: 800, fontSize: 56, lineHeight: 1.35, color: t >= (e.wrong.x ?? 1e9) ? '#9AA0AA' : INK, letterSpacing: 1}}>
          {e.wrong.t.split('|').map((r: string, i: number) => <div key={i}><span style={{backgroundImage: `linear-gradient(transparent 50%, ${RED} 50%, ${RED} 58%, transparent 58%)`, backgroundRepeat: 'no-repeat', backgroundSize: e.wrong.x != null ? wipe(e.wrong.x, 0.4) : '0% 100%'}}>{r}</span></div>)}</div></div> : null}
      {e.note && t >= e.note.s ? <div style={{...ap(e.note.s), marginTop: 36, background: '#EEF3FF', border: `3px solid ${BLUE}`, borderRadius: 22, padding: '18px 30px', fontFamily: G, fontWeight: 800, fontSize: 50, color: INK, letterSpacing: 1, whiteSpace: 'nowrap'}}>{rows(e.note.t, BLUE)}</div> : null}
      {e.right && t >= e.right.s ? <div style={{...ap(e.right.s), marginTop: 40, display: 'flex', alignItems: 'center', gap: 22, width: 960, boxSizing: 'border-box', padding: '0 20px'}}>
        {badge(BLUE, '○')}
        <div style={{fontFamily: G, fontWeight: 900, fontSize: 60, color: INK, letterSpacing: 1, whiteSpace: 'nowrap'}}>{e.right.pre}<span style={{padding: '0 10px', backgroundImage: 'linear-gradient(transparent 52%, #FFE45C 52%, #FFE45C 92%, transparent 92%)', backgroundRepeat: 'no-repeat', backgroundSize: wipe(e.right.h ?? e.right.s + 0.3)}}>{e.right.key}</span>{e.right.post ?? ''}</div></div> : null}
      {e.emoji && t >= e.emoji.s ? <div style={{display: 'flex', justifyContent: 'center', marginTop: 40}}><Emo n={e.emoji.n} z={e.emoji.z ?? 150} k={pop(e.emoji.s)} style={{transform: `scale(${Math.min(1.15, pop(e.emoji.s) * 1.15)}) rotate(${Math.sin(t * 4) * 6}deg)`}} /></div> : null}
    </div>);
  }

  if (e.k === 'm_solve') {
    // solve-on-passage: full passage card; after dimAt, everything greys except segs whose `on` time has passed.
    // seg kinds: p plain, b box (+ optional tag chip above), h highlighter wipe, u underline wipe, blank (fills with ans at e.ans.s)
    const SER = 'Georgia, "Times New Roman", serif';
    const wipe = (s0: number, d = 0.6) => `${cl((t - s0) / d) * 100}% 100%`;
    const col = (g: any) => (e.dimAt != null && t >= e.dimAt && !(g.on != null && t >= g.on)) ? '#C9CED8' : '#2A2A2A';
    const seg = (g: any, i: number): React.ReactNode => {
      if (g.k === 'u') return <span key={i} style={{color: col({on: g.s}), backgroundImage: `linear-gradient(transparent 88%, ${BLUE} 88%, ${BLUE} 100%)`, backgroundRepeat: 'no-repeat', backgroundSize: wipe(g.s, 0.8)}}>{g.c.map((x: any, j: number) => seg(x, j))}</span>;
      if (g.k === 'b') { const kb = t >= g.s ? pop(g.s) : 0, cc = g.c === 'b' ? BLUE : RED;
        return <span key={i} style={{position: 'relative', whiteSpace: 'nowrap', borderRadius: 10, padding: '5px 12px', margin: '0 3px', color: kb > 0.5 ? '#2A2A2A' : col(g), boxShadow: `inset 0 0 0 ${4 * Math.min(1, kb * 1.3)}px ${cc}`}}>{g.t}
          {g.tag && t >= g.tag.s ? (() => { const kt = pop(g.tag.s); return <span style={{position: 'absolute', left: '50%', bottom: '100%', transform: `translate(-50%, ${(1 - kt) * 10 - 2}px) scale(${0.6 + 0.4 * kt})`, opacity: Math.min(1, kt * 1.5), background: cc, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 24, lineHeight: 1.15, borderRadius: 8, padding: '1px 10px', whiteSpace: 'nowrap'}}>{g.tag.t}</span>; })() : null}</span>; }
      if (g.k === 'h') return <span key={i} style={{padding: '0 2px', backgroundImage: 'linear-gradient(transparent 15%, #FFE58A 15%, #FFE58A 90%, transparent 90%)', backgroundRepeat: 'no-repeat', backgroundSize: wipe(g.s), color: t >= g.s ? '#111' : col(g)}}>{g.t}</span>;
      if (g.k === 'blank') { const ka = e.ans && t >= e.ans.s ? pop(e.ans.s) : 0;
        return <span key={i} style={{display: 'inline-block', minWidth: 190, textAlign: 'center', borderBottom: `3px solid ${ka ? RED : '#2A2A2A'}`, lineHeight: 1.1, color: '#2A2A2A'}}>
          <span style={{display: 'inline-block', opacity: Math.min(1, ka * 1.5), transform: `scale(${0.6 + 0.4 * ka})`}}>{ka ? e.ans.t : '\u00A0'}</span></span>; }
      if (g.k === 'note') { const it = g.items.find((q: any) => t >= q.s && t < q.e); if (!it) return null;
        const kn = pop(it.s), ko = cl((it.e - t) / 0.25), k2 = Math.min(1, kn * 1.3) * ko;
        return <div key={i} style={{height: 92 * k2, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: G, fontWeight: 800, fontSize: it.fs ?? 48, color: INK, letterSpacing: 1, whiteSpace: 'nowrap', opacity: k2}}>
          <span style={{background: '#F1F4FB', border: `3px solid ${BLUE}`, borderRadius: 16, padding: '4px 22px', lineHeight: 1.3}}>{it.pre}<span style={{padding: '0 8px', backgroundImage: 'linear-gradient(transparent 55%, #FFE58A 55%, #FFE58A 92%, transparent 92%)', backgroundRepeat: 'no-repeat', backgroundSize: wipe(it.s + 0.2, 0.5)}}>{it.key}</span>{it.post ?? ''}</span></div>; }
      return <span key={i} style={{color: col(g)}}>{g.t}</span>;
    };
    const cur = [...(e.steps ?? [])].reverse().find((q: any) => t >= q.s);
    const kc = cur ? pop(cur.s) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{...card, boxShadow: 'none', width: 1000, boxSizing: 'border-box', padding: '34px 40px', fontFamily: SER, fontSize: e.fs ?? 35, lineHeight: e.lh ?? 1.6, textAlign: 'left'}}>
        <span style={{fontFamily: G, fontWeight: 800, color: BLUE, marginRight: 10}}>{e.no}</span>{e.segs.map(seg)}
        {e.opts ? <div style={{display: 'flex', flexWrap: 'wrap', columnGap: 34, rowGap: 4, marginTop: 18}}>
          {e.opts.map((o: string, j: number) => { const isA = e.ans && j + 1 === e.ans.n, ko = e.ans && t >= e.ans.s ? pop(e.ans.s) : 0;
            return <span key={j} style={{position: 'relative', whiteSpace: 'nowrap', color: ko && !isA ? '#C9CED8' : '#2A2A2A', fontWeight: ko && isA ? 700 : 400}}>{'①②③④⑤'[j]} {o}
              {isA && ko ? <span style={{position: 'absolute', left: -14, top: -4, right: -14, bottom: -4, border: `4px solid ${RED}`, borderRadius: 999, transform: `scale(${0.7 + 0.3 * ko})`, opacity: Math.min(1, ko * 1.5)}} /> : null}</span>; })}
        </div> : null}
      </div>
      {e.steps ? <div style={{height: 110, marginTop: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {cur ? <div key={cur.s} style={{fontFamily: G, fontWeight: 800, fontSize: cur.fs ?? 60, color: INK, letterSpacing: 2, whiteSpace: 'nowrap', opacity: Math.min(1, kc * 1.4), transform: `translateY(${(1 - kc) * 20}px)`}}>
          {cur.pre}<span style={{padding: '0 12px', backgroundImage: 'linear-gradient(transparent 55%, #FFE58A 55%, #FFE58A 92%, transparent 92%)', backgroundRepeat: 'no-repeat', backgroundSize: wipe(cur.s + 0.2, 0.5)}}>{cur.key}</span>{cur.post ?? ''}</div> : null}
      </div> : null}
    </div>);
  }

  if (e.k === 'm_psg') {
    // calm passage card: progress dots + numbered head, serif passage (dim / plain / signal box / highlighter wipe), rule lines below
    const wipe = (s0: number) => `${cl((t - s0) / 0.6) * 100}% 100%`;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.n ? <div style={{display: 'flex', gap: 16, marginBottom: 30}}>{Array.from({length: 5}, (_, i) => <div key={i} style={{width: i + 1 === e.n ? 54 : 18, height: 18, borderRadius: 9, background: i + 1 <= e.n ? BLUE : LINE}} />)}</div> : null}
      <div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: G, fontWeight: 800, fontSize: 76, color: INK, letterSpacing: 3, marginBottom: 34}}>{e.n ? <span style={{color: BLUE}}>{e.n}</span> : null}<div>{rows(e.title, RED)}</div></div>
      <div style={{...card, boxShadow: 'none', width: 960, boxSizing: 'border-box', padding: '44px 46px', fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 52, lineHeight: 1.75, color: '#333'}}>
        {e.segs.map((g: any, i: number) => {
          if (g.k === 'd') return <span key={i} style={{color: '#C3C8D2'}}>{g.t}</span>;
          if (g.k === 'b') { const kb = t >= g.s ? pop(g.s) : 0, col = g.c === 'r' ? RED : BLUE;
            return <span key={i} style={{whiteSpace: 'nowrap', borderRadius: 10, padding: '0 6px', fontWeight: 700, color: kb > 0.5 ? col : '#333', boxShadow: `inset 0 0 0 ${5 * Math.min(1, kb * 1.3)}px ${col}`, transition: 'none'}}>{g.t}</span>; }
          if (g.k === 'h') return <span key={i} style={{padding: '0 4px', backgroundImage: 'linear-gradient(transparent 12%, #FFE58A 12%, #FFE58A 92%, transparent 92%)', backgroundRepeat: 'no-repeat', backgroundSize: wipe(g.s), color: t >= g.s ? '#111' : '#333'}}>{g.t}</span>;
          return <span key={i}>{g.t}</span>; })}
      </div>
      {e.chips ? <div style={{marginTop: 40, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, maxWidth: 980}}>
        {e.chips.map((c: any, i: number) => { const kc = t >= c.s ? pop(c.s) : 0;
          return <React.Fragment key={i}>{c.br ? <div style={{flexBasis: '100%', height: 0}} /> : null}<div style={{display: 'flex', alignItems: 'center', gap: 12, background: c.bg ?? '#fff', border: `3px solid ${BLUE}`, borderRadius: 16, padding: '6px 24px', whiteSpace: 'nowrap',
            opacity: Math.min(1, kc * 1.5), transform: `scale(${0.6 + 0.4 * kc})`}}>
            <span style={{fontFamily: c.ko ? G : 'Georgia, "Times New Roman", serif', fontWeight: c.ko ? 800 : 700, fontSize: c.ko ? 44 : 48, color: BLUE}}>{c.text}</span>{c.tag ? <span style={{fontFamily: G, fontWeight: 900, fontSize: 40, lineHeight: 1, color: '#fff', background: c.tag === '+' ? '#2E9E5B' : '#D9473C', borderRadius: 999, width: 46, height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c.tag === '+' ? '+' : '−'}</span> : null}</div></React.Fragment>; })}
      </div> : null}
      <div style={{marginTop: e.chips ? 36 : 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        {(e.rules ?? []).map((r: any, i: number) => { const kr = t >= r.s ? pop(r.s) : 0;
          return <div key={i} style={{fontFamily: G, fontWeight: 800, fontSize: r.fs ?? 72, color: INK, letterSpacing: 2, opacity: Math.min(1, kr * 1.4), transform: `translateY(${(1 - kr) * 20}px)`, whiteSpace: 'nowrap'}}>
            {r.pre}<span style={{padding: '0 12px', backgroundImage: 'linear-gradient(transparent 55%, #FFE58A 55%, #FFE58A 92%, transparent 92%)', backgroundRepeat: 'no-repeat', backgroundSize: wipe(r.s + 0.2)}}>{r.key}</span></div>; })}
      </div>
      {e.warn && t >= e.warn.s ? (() => { const kw = pop(e.warn.s);
        return <div style={{marginTop: 24, width: 960, boxSizing: 'border-box', background: '#FFF6DB', border: '4px solid #E3A400', borderRadius: 22, padding: '16px 26px', opacity: Math.min(1, kw * 1.4), transform: `translateY(${(1 - kw) * 24}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap'}}>
            <span style={{background: '#E3A400', color: '#fff', borderRadius: 12, padding: '2px 14px', fontFamily: G, fontWeight: 800, fontSize: 36}}>⚠ 주의</span>
            <span style={{fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: 42, color: '#333'}}>{e.warn.en}</span></div>
          <div style={{marginTop: 6, fontFamily: G, fontWeight: 800, fontSize: 42, color: '#7A5600', letterSpacing: 1}}>{e.warn.ko}</div>
        </div>; })() : null}
    </div>);
  }

  if (e.k === 'm_sig') {
    // calm signal card: progress dots, number disc, title, groups of serif chips each followed by a highlighted rule line
    const hlb = (s: number) => `${cl((t - s) / 0.5) * 100}% 100%`;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{display: 'flex', gap: 18, marginBottom: 40}}>{Array.from({length: e.total ?? 5}, (_, i) => <div key={i} style={{width: i + 1 === e.n ? 54 : 18, height: 18, borderRadius: 9, background: i + 1 <= e.n ? BLUE : LINE}} />)}</div>
      <div style={{width: 132, height: 132, borderRadius: '50%', border: `5px solid ${BLUE}`, color: BLUE, fontFamily: G, fontWeight: 800, fontSize: 76, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{e.n}</div>
      <div style={{fontFamily: G, fontWeight: 800, fontSize: 88, color: INK, marginTop: 30, letterSpacing: 3}}>{e.title}</div>
      {e.groups.map((g: any, gi: number) => <div key={gi} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: gi ? 34 : 56, opacity: t >= g.chips[0].s ? 1 : 0}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18, maxWidth: 960}}>
          {g.chips.map((c: any, ci: number) => { const kc = t >= c.s ? pop(c.s) : 0;
            return <div key={ci} style={{fontFamily: c.ko ? G : 'Georgia, "Times New Roman", serif', fontWeight: c.ko ? 800 : 700, fontSize: c.ko ? 50 : 56, color: BLUE, border: `3px solid ${BLUE}`, borderRadius: 16, padding: '6px 26px', background: '#fff',
              opacity: Math.min(1, kc * 1.4), transform: `translateY(${(1 - kc) * 24}px)`, whiteSpace: 'nowrap'}}>{c.text}</div>; })}
        </div>
        {g.rule ? <div style={{marginTop: 26, fontFamily: G, fontWeight: 800, fontSize: 70, color: INK, letterSpacing: 2, opacity: t >= g.rule.s ? Math.min(1, pop(g.rule.s) * 1.4) : 0, whiteSpace: 'nowrap'}}>
          {g.rule.pre ?? ''}<span style={{padding: '0 12px', backgroundImage: 'linear-gradient(transparent 55%, #FFE58A 55%, #FFE58A 92%, transparent 92%)', backgroundRepeat: 'no-repeat', backgroundSize: hlb(g.rule.s + 0.2)}}>{g.rule.key}</span></div> : null}
      </div>)}
    </div>);
  }

  if (e.k === 'm_list') {
    // checklist: title, rows slide in, check pops at ck
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.title ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 80, color: INK, marginBottom: 46, letterSpacing: e.clean ? 2 : -2}}>{rows(e.title, RED)}</div> : null}
      {e.items.map((it: any, j: number) => { const ki = t >= it.s ? pop(it.s) : 0, kc = it.ck != null && t >= it.ck ? pop(it.ck) : 0, cur = e.items.filter((x: any) => t >= x.s).length - 1 === j;
        return <div key={j} style={{...card, ...(e.clean ? {boxShadow: 'none'} : {}), width: 920, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, padding: '34px 44px', marginBottom: 30, opacity: ki ? (cur ? 1 : 0.55) * Math.min(1, ki * 1.6) : 0,
          transform: `translateX(${(1 - ki) * 80}px) scale(${cur ? 1.04 : 0.97})`, border: `4px solid ${cur ? BLUE : LINE}`}}>
          <div style={{flex: 'none', width: 100, height: 100, borderRadius: 22, border: `7px solid ${BLUE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84, fontWeight: 900, color: BLUE}}>
            <span style={{transform: `scale(${kc ? 1.6 - 0.6 * kc : 0})`}}>✓</span></div>
          <div style={{fontWeight: 900, fontSize: e.fs ?? (e.clean ? 60 : 66), letterSpacing: e.clean ? 1 : -1.5, color: INK, whiteSpace: 'nowrap'}}>{rows(it.text, RED)}</div></div>; })}
    </div>);
  }

  if (e.k === 'm_sheet') {
    // exam sheet image with a camera: eased zoom between boxes, focus spotlight (rest whitened), highlighter wipes, outline boxes, labels below, stamp
    const IW = e.iw, VW = 1080, VH = e.vh ?? 1000, cy = e.cy ?? 0.4;
    const ez = (x: number) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    const cams = e.cams; let ci = 0; cams.forEach((c: any, i: number) => { if (t >= c.s) ci = i; });
    const cur = cams[ci], prev = cams[Math.max(0, ci - 1)], q = ci === 0 ? 1 : ez(cl((t - cur.s) / 0.7));
    const bx = cur.box.map((v: number, i: number) => prev.box[i] + (v - prev.box[i]) * q);
    const bw = bx[2] - bx[0], bh = bx[3] - bx[1], lp = (f: (c: any) => number) => f(prev) + (f(cur) - f(prev)) * q;
    const hf = lp((c) => c.f ? 0.55 : 1), cyv = lp((c) => c.f ? cy : 0.5);
    const sc = Math.min(VW / bw, VH * hf / bh), tx = VW / 2 - (bx[0] + bw / 2) * sc, ty = VH * cyv - (bx[1] + bh / 2) * sc;
    const fa = cur.f ? (prev === cur || prev.f ? 1 : q) : (prev.f ? 1 - q : 0), fr = cur.f ?? prev.f;
    const R4 = (r: number[]) => ({left: r[0], top: r[1], width: r[2] - r[0], height: r[3] - r[1]});
    const labs = (e.labels ?? []).filter((l: any) => t >= l.s && (l.e == null || t < l.e));
    const st = (e.stamps ?? []).find((m: any) => t >= m.s && (m.e == null || t < m.e));
    return wrap(<div style={{position: 'relative', width: VW, height: VH, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: IW, height: e.ih, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${sc})`, background: '#fff', boxShadow: e.clean ? `0 0 0 ${2 / sc}px ${LINE}` : '0 20px 60px rgba(20,30,60,0.18)'}}>
        <Img src={staticFile(e.img)} style={{width: IW, height: e.ih, display: 'block'}} />
        {(e.marks ?? []).filter((m: any) => t >= m.s).map((m: any, i: number) => { const kw = cl((t - m.s) / 0.45), r = m.r;
          if (m.type === 'hl') return <div key={i} style={{position: 'absolute', ...R4(r), width: (r[2] - r[0]) * kw, background: m.c === 'b' ? 'rgba(110,150,255,0.42)' : 'rgba(255,215,40,0.5)', mixBlendMode: 'multiply', borderRadius: 4}} />;
          const kb = pop(m.s); return <div key={i} style={{position: 'absolute', ...R4([r[0] - 8, r[1] - 6, r[2] + 8, r[3] + 6]), border: `${5}px solid ${m.c === 'r' ? RED : m.c === 'y' ? '#E2B300' : BLUE}`, borderRadius: 10, opacity: kb, transform: `scale(${1.25 - 0.25 * kb})`}} />; })}
        {fr ? <div style={{position: 'absolute', ...R4([fr[0] - 10, fr[1] - 8, fr[2] + 10, fr[3] + 8]), borderRadius: 8, boxShadow: `0 0 0 4000px rgba(255,255,255,${0.8 * fa})`}} /> : null}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: VH * 0.66, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        {(st ? [] : labs).map((l: any, i: number) => { const kl = pop(l.s);
          return <div key={i} style={{fontFamily: G, fontWeight: 800, fontSize: l.size ?? 66, letterSpacing: e.clean ? 1.5 : -1.5, color: l.c === 'r' ? RED : INK, background: l.bg === 'y' ? '#FFE45C' : l.bg === 'b' ? '#C9D9FF' : '#fff',
            borderRadius: 18, padding: '10px 30px', boxShadow: e.clean ? 'none' : '0 10px 28px rgba(20,30,60,0.12)', border: e.clean && !l.bg ? `3px solid ${LINE}` : 'none', opacity: Math.min(1, kl * 1.6), transform: `scale(${0.6 + 0.4 * kl})`, whiteSpace: 'nowrap'}}>{rows(l.text, l.c === 'r' ? RED : BLUE)}</div>; })}
        {st ? <div style={{marginTop: 20, fontFamily: G, fontWeight: 800, fontSize: 120, color: '#fff', background: st.c === 'r' ? RED : BLUE, borderRadius: 26, padding: '12px 50px', whiteSpace: 'nowrap',
          letterSpacing: e.clean ? 3 : 0, transform: `rotate(${e.clean ? -3 : -5}deg) scale(${2 - pop(st.s)})`, opacity: pop(st.s), boxShadow: e.clean ? 'none' : '0 14px 34px rgba(20,30,60,0.3)'}}>{st.text}</div> : null}
      </div>
    </div>);
  }

  if (e.k === 'm_think') {
    // wrong-student thought bubbles one by one (latest bright), then stamp
    const bs = e.bubbles.filter((b: any) => t >= b.s), ks = e.stamp && t >= e.stamp.s ? pop(e.stamp.s) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 82, color: INK, marginBottom: e.clean ? 34 : 50, letterSpacing: e.clean ? 2 : -2, textAlign: 'center', lineHeight: e.clean ? 1.4 : 1.25}}>{rows(e.head, RED)}</div> : null}
      {bs.map((b: any, i: number) => { const kb = pop(b.s), cur = i === bs.length - 1;
        return <div key={i} style={{...card, ...(e.clean ? {boxShadow: 'none'} : {}), width: 900, boxSizing: 'border-box', borderRadius: 70, padding: '36px 50px', marginBottom: 34, fontWeight: 800, fontSize: 60, lineHeight: 1.45, letterSpacing: e.clean ? 1.5 : -1,
          opacity: (cur ? 1 : 0.5) * Math.min(1, kb * 1.6), transform: `translateY(${(1 - kb) * 50}px) scale(${cur ? 1 : 0.95})`}}>{rows(b.text, RED)}</div>; })}
      {ks ? <div style={{marginTop: e.clean ? 0 : 20, fontFamily: G, fontWeight: 800, fontSize: e.clean ? 100 : 120, color: '#fff', background: RED, borderRadius: 26, padding: '12px 50px', letterSpacing: e.clean ? 3 : 0, transform: `rotate(${e.clean ? -3 : -5}deg) scale(${2 - ks})`, opacity: ks, boxShadow: e.clean ? 'none' : '0 14px 34px rgba(224,71,62,0.4)'}}>{e.stamp.text}</div> : null}
    </div>);
  }

  if (e.k === 'm_pdf') {
    // PDF handout: page stack drops in, then pages flip away one by one (파라락), last page stays + badge
    const n = e.pages.length, W = e.w ?? 600, H = Math.round(W * 1287 / 910);
    const kb = e.badge && t >= e.badge.s ? pop(e.badge.s) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 72, color: INK, marginBottom: 34, letterSpacing: -2}}>{rows(e.head, BLUE)}</div> : null}
      <div style={{position: 'relative', width: W, height: H, transform: `rotate(${-5 * (1 - k) + Math.sin(t * 1.4) * 0.8}deg)`}}>
        {[3, 2, 1].map((d) => <div key={d} style={{position: 'absolute', inset: 0, transform: `translate(${d * 9}px, ${d * 9}px)`, background: '#fff', borderRadius: 10, border: `2px solid ${LINE}`, boxShadow: d === 3 ? '0 26px 50px rgba(20,30,60,0.3)' : 'none'}} />)}
        {e.pages.map((_: string, i: number) => i).reverse().map((i: number) => {
          const ft = e.flip + i * e.gap, p = i < n - 1 ? cl((t - ft) / 0.32) : 0;
          if (p >= 1) return null;
          return <div key={i} style={{position: 'absolute', inset: 0, transformOrigin: '0% 50%', transform: `perspective(2400px) rotateY(${-175 * p * p}deg)`, backfaceVisibility: 'hidden', borderRadius: 10, overflow: 'hidden', border: `2px solid ${LINE}`}}>
            <Img src={staticFile(e.pages[i])} style={{width: W, height: H, display: 'block'}} />
            {p > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(20,30,60,${0.35 * p})`}} /> : null}
          </div>; })}
        <div style={{position: 'absolute', right: -40, top: -36, background: BLUE, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 50, borderRadius: 999, padding: '8px 28px', transform: 'rotate(8deg)', boxShadow: '0 10px 24px rgba(35,82,232,0.35)'}}>{e.tag ?? `PDF ${n}p`}</div>
        {kb ? <div style={{position: 'absolute', left: '50%', bottom: -60, background: RED, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 64, borderRadius: 22, padding: '12px 36px', whiteSpace: 'nowrap',
          transform: `translateX(-50%) rotate(-4deg) scale(${(2 - kb) * (1 + 0.04 * Math.sin(t * 6))})`, opacity: kb, boxShadow: '0 12px 26px rgba(224,71,62,0.4)'}}>{e.badge.text}</div> : null}
      </div>
    </div>);
  }
  if (e.k === 'm_book') {
    // one book in the spotlight: big cover drops in, name + title, then tag chips one at a time (newest = big), stamp on the cover
    const kc = pop(e.s), ks = e.stamp && t >= e.stamp.s ? pop(e.stamp.s) : 0;
    const tags = (e.tags ?? []).filter((g: any) => t >= g.s);
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative', transform: `rotate(${-6 * (1 - kc) + Math.sin(t * 1.6) * 1.2}deg) translateY(${(1 - kc) * -120}px)`}}>
        <Img src={staticFile(e.img)} style={{width: e.w ?? 370, borderRadius: 10, boxShadow: '0 26px 50px rgba(20,30,60,0.35)', display: 'block'}} />
        {ks ? <div style={{position: 'absolute', left: '78%', bottom: 50, background: RED, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 62, borderRadius: 20, padding: '10px 26px',
          transform: `rotate(10deg) scale(${(2 - ks) * (1 + 0.04 * Math.sin(t * 6))})`, opacity: ks, boxShadow: '0 12px 26px rgba(224,71,62,0.4)', whiteSpace: 'nowrap'}}>{e.stamp.text}</div> : null}
      </div>
      <div style={{marginTop: 26, fontWeight: 900, fontSize: 40, color: MUTE}}>{e.name}</div>
      <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, minHeight: 200}}>
        {tags.map((g: any, i: number) => { const kg = pop(g.s), cur = i === tags.length - 1;
          return cur ? <div key={i} style={{fontFamily: G, fontWeight: 800, fontSize: 76, color: g.c === 'r' ? '#fff' : INK, background: g.c === 'r' ? RED : 'transparent',
            borderRadius: 18, padding: g.c === 'r' ? '6px 30px' : 0, letterSpacing: -1.5, opacity: Math.min(1, kg * 1.6), transform: `scale(${0.6 + 0.4 * kg})`, whiteSpace: 'nowrap'}}>{rows(g.text, BLUE)}</div>
          : <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, fontWeight: 900, fontSize: 42, color: '#4A5366', background: '#EEF2F8', borderRadius: 999, padding: '6px 24px', whiteSpace: 'nowrap'}}>
              <span style={{color: BLUE}}>✓</span>{g.text.replace(/[{}]/g, '')}</div>; })}
      </div>
    </div>);
  }
  if (e.k === 'm_map') {
    // 4-stop roadmap; with `on`, that stop grows + lights up, the others dim
    const on = e.on;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head && t >= e.head.s ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 80, color: INK, marginBottom: 40, transform: `scale(${0.6 + 0.4 * pop(e.head.s)})`}}>{rows(e.head.text, BLUE)}</div> : null}
      <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
        {e.items.map((it: any, j: number) => { const ki = t >= it.s ? pop(it.s) : 0, lit = on == null || on === j, big = on === j;
          return <React.Fragment key={j}>
            {j ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 44, color: MUTE, opacity: ki}}>›</div> : null}
            <div style={{width: big ? 290 : 200, height: big ? 290 : 200, borderRadius: '50%', background: lit ? (big ? RED : BLUE) : '#E6EAF2', color: lit ? '#fff' : MUTE,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: G, fontWeight: 800, opacity: Math.min(1, ki * 1.6),
              transform: `scale(${(0.5 + 0.5 * ki) * (big ? 1 + 0.04 * Math.sin(t * 5) : 1)})`, boxShadow: big ? '0 18px 40px rgba(224,71,62,0.35)' : 'none'}}>
              <div style={{fontSize: big ? 54 : 38, opacity: 0.85}}>{j + 1}</div><div style={{fontSize: big ? 86 : 58, letterSpacing: -2}}>{it.text}</div></div>
          </React.Fragment>; })}
      </div>
      {e.sub && t >= e.sub.s ? <div style={{marginTop: 50, fontFamily: G, fontWeight: 800, fontSize: 74, color: INK, transform: `scale(${0.6 + 0.4 * pop(e.sub.s)})`}}>{rows(e.sub.text, RED)}</div> : null}
    </div>);
  }

  if (e.k === 'm_duo') {
    // two books side by side: label pill first, then the cover drops in, then its name
    return wrap(<div style={{display: 'flex', justifyContent: 'center', gap: 50}}>
      {e.cols.map((c: any, j: number) => { const kp = t >= c.s ? pop(c.s) : 0, ki = t >= c.is ? pop(c.is) : 0, cur = e.cols.filter((x: any) => t >= x.s).length - 1 === j;
        return <div key={j} style={{width: 440, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, kp * 1.6) * (cur ? 1 : 0.45)}}>
          <div style={{background: c.c === 'r' ? RED : c.c === 'k' ? INK : BLUE, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 52, borderRadius: 999, padding: '12px 34px', whiteSpace: 'nowrap', transform: `scale(${0.6 + 0.4 * kp})`}}>{c.pill}</div>
          <div style={{height: 560, display: 'flex', alignItems: 'center'}}>
            {ki ? <Img src={staticFile(c.img)} style={{width: c.w ?? 360, maxHeight: 520, objectFit: 'contain', borderRadius: 8, boxShadow: '0 24px 48px rgba(20,30,60,0.32)', opacity: Math.min(1, ki * 2),
              transform: `translateY(${(1 - ki) * -140}px) rotate(${(j ? 3 : -3) * (1 - ki)}deg) scale(${cur ? 1 : 0.92})`}} /> : null}</div>
          {ki ? <div style={{fontWeight: 900, fontSize: 44, color: INK, textAlign: 'center', lineHeight: 1.25, opacity: ki}}>{rows(c.name, BLUE)}</div> : null}
        </div>; })}
    </div>);
  }

  if (e.k === 'm_num') {
    // big counting numbers: 80개 × 주 5일
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 64, color: MUTE, marginBottom: 20}}>{e.head}</div> : null}
      {e.parts.map((pt: any, j: number) => { const kp = t >= pt.s ? pop(pt.s) : 0, n = Math.round(pt.n * cl((t - pt.s) / 0.6));
        return t >= pt.s ? <div key={j} style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: j ? 10 : 0, transform: `scale(${0.6 + 0.4 * kp})`}}>
          {pt.pre ? <span style={{fontFamily: G, fontWeight: 800, fontSize: 80, color: INK}}>{pt.pre}</span> : null}
          <span style={{fontFamily: G, fontWeight: 800, fontSize: 230, color: pt.c === 'r' ? RED : BLUE, letterSpacing: -6, lineHeight: 1}}>{n}</span>
          <span style={{fontFamily: G, fontWeight: 800, fontSize: 90, color: INK}}>{pt.unit}</span></div> : null; })}
      {e.foot && t >= e.foot.s ? <div style={{marginTop: 30, background: INK, color: '#fff', borderRadius: 20, padding: '12px 34px', fontWeight: 900, fontSize: 54, transform: `scale(${0.6 + 0.4 * pop(e.foot.s)})`}}>{rows(e.foot.text, '#FFD84D')}</div> : null}
    </div>);
  }

  if (e.k === 'm_check') {
    // vocab list: tick the ones you know; next day only the unticked stay (복습) + new words arrive
    const nx = t >= e.next.s, kn = nx ? pop(e.next.s) : 0;
    const row = (w: any, i: number, tag?: any) => <div key={w.w + i} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '16px 34px', borderBottom: `2px solid ${LINE}`, opacity: tag && tag.slide ? Math.min(1, pop(tag.s) * 1.6) : 1,
      transform: tag && tag.slide ? `translateX(${(1 - pop(tag.s)) * 200}px)` : 'none'}}>
      <div style={{width: 64, height: 64, borderRadius: 14, border: `5px solid ${w.ck != null && t >= w.ck && !tag ? BLUE : MUTE}`, background: w.ck != null && t >= w.ck && !tag ? BLUE : '#fff', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 900, transform: w.ck != null && t >= w.ck && !tag ? `scale(${1 + 0.2 * Math.sin(cl((t - w.ck) / 0.25) * Math.PI)})` : 'none'}}>{w.ck != null && t >= w.ck && !tag ? '✓' : ''}</div>
      <div style={{fontFamily: DISPLAY.serif, fontWeight: 700, fontSize: 60, color: INK, flex: 1}}>{w.w}</div>
      <div style={{fontWeight: 800, fontSize: 40, color: '#4A5366'}}>{w.m}</div>
      {tag && t >= tag.s ? <div style={{background: tag.c === 'r' ? RED : BLUE, color: '#fff', fontWeight: 900, fontSize: 32, borderRadius: 10, padding: '4px 14px', transform: `scale(${0.5 + 0.5 * pop(tag.s)})`}}>{tag.text}</div> : null}</div>;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontFamily: G, fontWeight: 800, fontSize: 66, color: INK, marginBottom: 24}}>{nx ? rows('{다음 날}', RED) : rows(e.head, BLUE)}</div>
      <div style={{width: 900, ...card, overflow: 'hidden', transform: nx ? `rotateY(${(1 - kn) * 90}deg)` : 'none'}}>
        {!nx ? e.words.map((w: any, i: number) => row(w, i)) : [...e.words.filter((w: any) => w.ck == null).map((w: any, i: number) => row(w, i, {text: '복습', c: 'r', s: e.rev})),
          ...e.fresh.words.map((w: any, i: number) => t >= e.fresh.s + i * 0.15 ? row(w, 10 + i, {text: 'NEW', s: e.fresh.s + i * 0.15, slide: true}) : null)]}
      </div>
    </div>);
  }

  if (e.k === 'm_week') {
    const days = ['월', '화', '수', '목', '금'];
    const kw = t >= e.wk.s ? pop(e.wk.s) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{display: 'flex', gap: 14}}>
        {days.map((d, j) => { const kd = t >= e.s + j * 0.12 ? pop(e.s + j * 0.12) : 0;
          return <div key={j} style={{width: 118, height: 240, ...card, borderRadius: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, kd * 1.6), transform: `translateY(${(1 - kd) * 40}px)`}}>
            <div style={{fontFamily: G, fontWeight: 800, fontSize: 52, color: INK}}>{d}</div><div style={{fontWeight: 900, fontSize: 40, color: BLUE, marginTop: 10}}>80개</div></div>; })}
        <div style={{width: 250, height: 240, borderRadius: 22, background: kw ? RED : '#E6EAF2', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${kw ? (0.7 + 0.3 * kw) * (1 + 0.04 * Math.sin(t * 6)) : 1})`, boxShadow: kw ? '0 16px 36px rgba(224,71,62,0.4)' : 'none'}}>
          <div style={{fontFamily: G, fontWeight: 800, fontSize: 52, color: kw ? '#fff' : MUTE}}>토·일</div>
          {kw ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 50, marginTop: 10, lineHeight: 1.1, textAlign: 'center'}}>누적<br />총복습</div> : null}</div>
      </div>
      {kw ? <div style={{marginTop: 50, fontFamily: G, fontWeight: 800, fontSize: 80, color: INK, transform: `scale(${0.6 + 0.4 * kw})`}}>{rows(e.wk.text, RED)}</div> : null}
    </div>);
  }

  if (e.k === 'm_grad') {
    // one word card fills 5 ticks, gets a 졸업! stamp and flies out
    const kf = e.fly != null ? cl((t - e.fly) / 0.5) : 0, n = e.ticks.filter((x: number) => t >= x).length, ks = t >= e.stamp.s ? pop(e.stamp.s) : 0;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head && t >= e.head.s ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 84, color: INK, marginBottom: 40, transform: `scale(${0.6 + 0.4 * pop(e.head.s)})`}}>{rows(e.head.text, BLUE)}</div> : null}
      <div style={{position: 'relative', width: 820, ...card, padding: '44px 50px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateX(${kf * kf * 1200}px) rotate(${kf * 25}deg)`, opacity: 1 - kf}}>
        <div style={{fontFamily: DISPLAY.serif, fontWeight: 700, fontSize: 110, color: INK}}>{e.word}</div>
        <div style={{fontWeight: 800, fontSize: 48, color: '#4A5366', marginTop: 4}}>{e.mean}</div>
        <div style={{display: 'flex', gap: 22, marginTop: 34}}>{e.ticks.map((x: number, j: number) => { const on = t >= x;
          return <div key={j} style={{width: 100, height: 100, borderRadius: 20, border: `6px solid ${on ? BLUE : LINE}`, background: on ? BLUE : '#fff', color: '#fff', fontSize: 70, fontWeight: 900,
            display: 'flex', alignItems: 'center', justifyContent: 'center', transform: on ? `scale(${1 + 0.25 * Math.sin(cl((t - x) / 0.25) * Math.PI)})` : 'none'}}>{on ? '✓' : ''}</div>; })}</div>
        <div style={{marginTop: 20, fontWeight: 900, fontSize: 44, color: n >= 5 ? RED : MUTE}}>체크 {n}/5</div>
        {ks ? <div style={{position: 'absolute', right: -30, bottom: -50, border: `8px solid ${RED}`, color: RED, background: 'rgba(255,255,255,0.92)', fontFamily: G, fontWeight: 800, fontSize: 80, borderRadius: 20, padding: '4px 30px',
          transform: `rotate(12deg) scale(${2 - ks})`, opacity: ks}}>{e.stamp.text}</div> : null}
      </div>
    </div>);
  }

  if (e.k === 'm_chunk') {
    // sentence split into chunks: slashes drop in, role labels pop under each chunk, then the pattern translation line by line
    const sl = e.slash != null && t >= e.slash, ksl = sl ? cl((t - e.slash) / 0.3) : 0;
    const hi = (c: any) => e.flow ? c.on != null && t >= c.on : false;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {e.head && t >= e.head.s ? <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 34, transform: `scale(${0.6 + 0.4 * pop(e.head.s)})`}}>
        <div style={{background: e.head.c === 'r' ? RED : BLUE, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 60, borderRadius: 999, padding: '10px 36px'}}>{e.head.pill}</div>
        {e.head.text ? <div style={{fontFamily: G, fontWeight: 800, fontSize: 58, color: INK}}>{rows(e.head.text, RED)}</div> : null}</div> : null}
      <div style={{width: 960, ...card, padding: '40px 30px 30px'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', rowGap: 18}}>
          {e.chunks.map((c: any, j: number) => { const kl = c.ls != null && t >= c.ls ? pop(c.ls) : 0, on = hi(c);
            return <React.Fragment key={j}>
              {j && sl ? <div style={{fontFamily: DISPLAY.serif, fontSize: 72, color: RED, fontWeight: 700, margin: '0 6px', transform: `translateY(${(1 - ksl) * -40}px)`, opacity: ksl}}>/</div> : j ? <div style={{width: 18}} /> : null}
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <div style={{fontFamily: DISPLAY.serif, fontWeight: 700, fontSize: 68, color: e.flow && !on ? '#B8BFCC' : INK, background: on ? 'rgba(255,216,77,0.55)' : 'transparent', borderRadius: 10, padding: '0 8px',
                  transform: on ? `scale(${1 + 0.08 * Math.sin(cl((t - c.on) / 0.3) * Math.PI)})` : 'none'}}>{c.t}</div>
                <div style={{height: 52, marginTop: 6}}>{kl ? <div style={{background: c.c === 'r' ? RED : c.c === 'k' ? INK : BLUE, color: '#fff', fontWeight: 900, fontSize: 36, borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap', transform: `scale(${kl})`}}>{c.lab}</div> : null}</div>
              </div></React.Fragment>; })}
        </div>
        {e.ko ? <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 20, borderTop: `3px dashed ${LINE}`, paddingTop: 24, minHeight: 80}}>
          {e.ko.filter((k: any) => t >= k.s).map((k: any, j: number) => <div key={j} style={{fontWeight: 900, fontSize: 54, color: INK, transform: `translateY(${(1 - pop(k.s)) * 20}px)`, opacity: Math.min(1, pop(k.s) * 1.6)}}>{rows(k.t, BLUE)}</div>)}</div> : null}
      </div>
      {e.bubble ? (() => { const cur = e.bubble.filter((b: any) => t >= b.s);
        return cur.length ? <div style={{position: 'relative', marginTop: 40, display: 'flex', alignItems: 'center', gap: 20}}>
          <Emo n={e.bubbleEmoji ?? 'thinking'} z={130} />
          <div style={{background: '#fff', border: `5px solid ${INK}`, borderRadius: 40, padding: '20px 40px', fontWeight: 900, fontSize: 54, color: INK, maxWidth: 760}}>
            {cur.map((b: any, j: number) => <span key={j} style={{color: j === cur.length - 1 ? (b.c === 'b' ? BLUE : INK) : MUTE}}>{type(b.t, t, b.s, 0.35)} </span>)}</div></div> : null; })() : null}
      {e.chips ? <div style={{display: 'flex', gap: 20, marginTop: 34}}>{e.chips.filter((c: any) => t >= c.s).map((c: any, j: number) =>
        <div key={j} style={{fontFamily: G, fontWeight: 800, fontSize: 56, color: '#fff', background: c.c === 'r' ? RED : BLUE, borderRadius: 18, padding: '8px 28px', transform: `scale(${0.6 + 0.4 * pop(c.s)})`}}>{c.t}</div>)}</div> : null}
    </div>);
  }

  if (e.k === 'm_para') {
    // 해석 = sentence (one line) vs 독해 = paragraph (block)
    return wrap(<div style={{display: 'flex', justifyContent: 'center', gap: 40}}>
      {e.cols.map((c: any, j: number) => { const kc = t >= c.s ? pop(c.s) : 0;
        return <div key={j} style={{width: 440, opacity: Math.min(1, kc * 1.6), transform: `scale(${0.7 + 0.3 * kc})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: G, fontWeight: 800, fontSize: 80, color: j ? RED : BLUE}}>{c.a}</div>
          <div style={{fontFamily: G, fontWeight: 800, fontSize: 60, color: INK, margin: '6px 0 26px'}}>= {c.b}</div>
          <div style={{width: 440, height: 440, ...card, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: j ? 'flex-start' : 'center', gap: 22}}>
            {(j ? [1, 0.92, 0.97, 0.85, 0.95, 0.9, 0.6] : [1]).map((w, i) => <div key={i} style={{height: 28, width: `${w * 100 * cl((t - c.s - i * 0.08) / 0.3)}%`, borderRadius: 14, background: j ? (i < 2 ? '#F7B9B4' : '#E6EAF2') : '#BFD0FF'}} />)}
          </div></div>; })}
    </div>);
  }

  if (e.k === 'm_read') {
    // paragraph card: phase 1 links two different words that mean the same; phase 2 circles signal words and underlines the key sentences
    const p2 = t >= e.p2;
    const word = (w: any, i: number) => {
      const lk = !p2 && w.link != null && t >= w.link, sg = p2 && w.sig && t >= w.sig.s, ul = p2 && w.ul != null && t >= e.ul;
      return <span key={i} style={{position: 'relative', display: 'inline-block', marginRight: 14, color: (p2 && !w.ul && !w.sig) ? '#9AA3B5' : INK,
        background: lk ? 'rgba(255,216,77,0.6)' : 'transparent', borderRadius: 8, padding: '0 4px', borderBottom: ul ? `6px solid ${RED}` : '6px solid transparent'}}>
        {w.t}
        {sg ? <span style={{position: 'absolute', left: -8, right: -8, top: -6, bottom: -6, border: `5px solid ${w.sig.c === 'b' ? BLUE : RED}`, borderRadius: 40, transform: `scale(${0.6 + 0.4 * pop(w.sig.s)})`}} /> : null}
      </span>; };
    const hd = p2 ? e.h2 : e.h1;
    return wrap(<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {t >= hd.s ? <div key={p2 ? 2 : 1} style={{fontFamily: G, fontWeight: 800, fontSize: 64, color: INK, marginBottom: 30, transform: `scale(${0.6 + 0.4 * pop(hd.s)})`}}>{rows(hd.text, p2 ? RED : BLUE)}</div> : null}
      {p2 ? <div style={{display: 'flex', gap: 16, marginBottom: 26, height: 64}}>{e.words.filter((w: any) => w.sig && t >= w.sig.s).map((w: any, i: number) =>
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, border: `4px solid ${w.sig.c === 'b' ? BLUE : RED}`, borderRadius: 999, padding: '4px 20px', transform: `scale(${0.6 + 0.4 * pop(w.sig.s)})`, background: '#fff'}}>
          <span style={{fontFamily: DISPLAY.serif, fontWeight: 700, fontSize: 38, color: INK}}>{w.t.replace(',', '')}</span>
          <span style={{fontFamily: G, fontWeight: 800, fontSize: 34, color: w.sig.c === 'b' ? BLUE : RED}}>{w.sig.lab}</span></div>)}</div> : null}
      <div style={{position: 'relative', width: 960, ...card, padding: '40px 40px 40px', fontFamily: DISPLAY.serif, fontWeight: 700, fontSize: 52, lineHeight: 1.9}}>
        {e.words.map(word)}
        {!p2 && e.eq && t >= e.eq.s ? <div style={{position: 'absolute', right: 30, bottom: -36, background: INK, color: '#FFD84D', fontFamily: G, fontWeight: 800, fontSize: 48, borderRadius: 16, padding: '8px 26px', transform: `scale(${0.6 + 0.4 * pop(e.eq.s)})`}}>{e.eq.text}</div> : null}
        {p2 && e.key && t >= e.key.s ? <div style={{position: 'absolute', right: 30, bottom: -36, background: RED, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 48, borderRadius: 16, padding: '8px 26px', transform: `scale(${0.6 + 0.4 * pop(e.key.s)})`}}>{e.key.text}</div> : null}
      </div>
    </div>);
  }

  if (e.k === 'm_stairs') {
    // 4-part conquest staircase; types pop onto each step; at the end a red arrow jumps straight to 빈칸 and the stairs shake
    const cr = e.crash && t >= e.crash.s, kc = cr ? cl((t - e.crash.s) / 0.5) : 0, shake = cr && t < e.crash.s + 1.2 ? Math.sin(t * 40) * 8 : 0;
    return wrap(<div style={{position: 'relative', height: 900}}>
      {e.head && t >= e.head.s ? <div style={{position: 'absolute', left: 60, top: 0, fontFamily: G, fontWeight: 800, fontSize: 70, color: INK, transform: `scale(${0.6 + 0.4 * pop(e.head.s)})`, transformOrigin: '0 50%'}}>{rows(e.head.text, RED)}</div> : null}
      <div style={{position: 'absolute', left: 40, right: 40, bottom: 0, display: 'flex', alignItems: 'flex-end', gap: 12, transform: `translateX(${shake}px)`}}>
        {e.parts.map((pt: any, j: number) => { const kp = t >= pt.s ? pop(pt.s) : 0, cur = e.parts.filter((x: any) => t >= x.s).length - 1 === j && !cr;
          return <div key={j} style={{flex: 1, height: 330 + j * 140, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', borderRadius: '22px 22px 0 0',
            background: cr && j < 3 ? '#E6EAF2' : cur ? BLUE : kp ? '#2B3A67' : '#E6EAF2', opacity: kp ? 1 : 0.35, transform: `translateY(${(1 - kp) * 60}px) rotate(${cr && j < 3 ? (j - 1) * 4 * kc : 0}deg)`, padding: '18px 10px', boxShadow: cur ? '0 16px 36px rgba(35,82,232,0.35)' : 'none'}}>
            <div style={{fontFamily: G, fontWeight: 800, fontSize: 46, color: '#fff', textAlign: 'center', opacity: kp}}>{j + 1}파트</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12}}>{pt.items.filter((x: any) => t >= x.s).map((x: any, i: number) =>
              <div key={i} style={{background: cr && j === 3 && x.t === '빈칸' ? RED : '#fff', color: cr && j === 3 && x.t === '빈칸' ? '#fff' : INK, borderRadius: 12, padding: '6px 4px', textAlign: 'center', fontWeight: 900, fontSize: x.t.length > 4 ? 30 : 36,
                transform: `scale(${(0.6 + 0.4 * pop(x.s)) * (cr && j === 3 && x.t === '빈칸' ? 1.15 : 1)})`}}>{x.t}</div>)}</div>
          </div>; })}
      </div>
      {cr ? <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={900} viewBox="0 0 1080 900">
        <path d="M120 880 Q 500 120 860 240" fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cl((t - e.crash.s) / 0.4)} /></svg> : null}
      {e.boom && t >= e.boom.s ? <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, transform: `scale(${0.6 + 0.4 * pop(e.boom.s)}) rotate(-4deg)`}}>
        <Emo n="exploding" z={130} /><div style={{background: RED, color: '#fff', fontFamily: G, fontWeight: 800, fontSize: 76, borderRadius: 20, padding: '10px 34px', boxShadow: '0 16px 36px rgba(224,71,62,0.4)'}}>{e.boom.text}</div></div> : null}
    </div>);
  }
  return null;
};
