import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Video';
import {FPS} from './theme';
import {scenes, chapters, TOTAL} from './data/scenes';
import transcript from './data/transcript.json';
import {Scene, Segment} from './types';
import {Reel, REEL_TOTAL} from './reel/Reel';
import {Short, ShortProps, END, shortLength} from './short/Short';
import {Paper} from './paper/Paper';
import {Emo} from './emo/Emo';
import paperLines from './paper/full_lines.json';
import {Captioned, CAPTIONED_TOTAL} from './captioned/Captioned';
import ep2 from './ep2/scenes_cut.json';
import ep2Transcript from './ep2/transcript.json';
import ep3 from './ep3/scenes_cut.json';
import ep3Transcript from './ep3/transcript.json';
import ep3Captions from './ep3/captions.json';
import ep4 from './ep4/scenes_cut.json';
import ep4Transcript from './ep4/transcript.json';
import ep4Captions from './ep4/captions.json';
import ep4Fx from './ep4/fx.json';
import {Fx} from './components/Fx';
import {Tip} from './tip/Tip';
import {Cover} from './tip/Cover';
import {StudyCard} from './tip/StudyCard';
import {SeriesCover} from './tip/SeriesCover';
import {LongForm, LFMark} from './tip/LongForm';
import {Rp9Long} from './tip/Rp9Long';
import {Thumb} from './tip/Thumb';
import {Hl, HlChunk} from './tip/Hl';
import {PatDesign} from './tip/PatDesign';
import {Mg, MgScene} from './tip/Mg';
import {Mg2} from './tip/Mg2';
import {Gr, GrEl, GrTheme} from './tip/Gr';
import rp10 from './tip/rp10.json';
import rp11 from './tip/rp11.json';
import rp12 from './tip/rp12.json';
import rp13 from './tip/rp13.json';
import rp13r from './tip/rp13r.json';
import rp13f from './tip/rp13f.json';
import rp13v2 from './tip/rp13v2.json';
import rp14 from './tip/rp14.json';
import rp15 from './tip/rp15.json';
import rp16 from './tip/rp16.json';
import rp17 from './tip/rp17.json';
import rp18 from './tip/rp18.json';
import rp19 from './tip/rp19.json'
import rp21 from './tip/rp21.json'
import rp22 from './tip/rp22.json'
import rp23 from './tip/rp23.json'
import {Wr} from './tip/Wr';
import {HandCover} from './tip/HandCover';
import rp12b from './tip/rp12b.json';
import rp9 from './tip/rp9.json';
import rp9r from './tip/rp9r.json';
import rp9vo from './tip/rp9vo.json';
import {Listen} from './tip/Listen';
import {Annot, Mark} from './tip/Annot';
import annotSample from './tip/annot_sample.json';
import rp4 from './tip/rp4.json';
import rp4hook from './tip/rp4hook.json';
import rp5s from './tip/rp5_sample.json';
import rp5 from './tip/rp5.json';
import rp5short from './tip/rp5short.json';
import rp6 from './tip/rp6.json';
import rp7s from './tip/rp7_sample.json';
import rp7 from './tip/rp7.json';
import rp7hook from './tip/rp7hook.json';
import rp8 from './tip/rp8.json';
import rp5sA from './tip/rp5short_A.json';
import rp5sB from './tip/rp5short_B.json';
import rp5sC from './tip/rp5short_C.json';
import listenLines from './tip/listen_lines.json';
import listenZooms from './tip/listen_zooms.json';
import tipLines from './tip/lines.json';
import tipZooms from './tip/zooms.json';

const EP2_EMPH = {
  key: '덩어리|전치사|명사|주어|동사|준동사|접속사|슬래시|콤마|문장 부호|ing|-ed|\\bto\\b|\\bof\\b|\\bas\\b|measure|Despite',
  warn: '아니죠|안 끊|끊지 말|끊지 않',
};
const EP3_EMPH = {
  key: '\\d+(?:~\\d+)?번|\\d+, ?\\d+번|\\d(?:~\\d)?등급|\\d단계|목적|심경|대의 ?파악|도표|일치 불일치|어법|어휘|빈칸|함축 의미|무관한 문장|순서 삽입|문삽|요약|스토리 장문|장문|지시사|연결사|역접속사|역접|순접|주제문?|선행사|수일치|능동|수동|이니셜|필기가 생명|예측|핵심|동사 n\\+1개',
  warn: '무조건|절대|꼭|주의|조심|낚시|틀리|오답|하지 마세요|안 됩니다',
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Main} fps={FPS} width={1920} height={1080}
      durationInFrames={Math.round(TOTAL * FPS)}
      defaultProps={{scenes, chapters, total: TOTAL, segments: transcript as Segment[]}} />
    <Composition id="Ep2" component={Main} fps={FPS} width={1920} height={1080}
      durationInFrames={Math.round(ep2.total * FPS)}
      defaultProps={{scenes: ep2.scenes as Scene[], chapters: ep2.chapters, total: ep2.total, segments: ep2Transcript as Segment[], captions: []}} />
    {SHORTS.map((p) => (
      <Composition key={p.id} id={p.id} component={Short} fps={FPS} width={1080} height={1920}
        durationInFrames={Math.round((shortLength(p.props.parts) + END + (p.props.intro ?? 0)) * FPS)} defaultProps={p.props} />
    ))}
    {(['A', 'B', 'C'] as const).map((look) => (
      <Composition key={look} id={`Tip${look}`} component={Tip} fps={30} width={1080} height={1920} durationInFrames={3990}
        defaultProps={{video: 'cut3hi.mp4', lines: tipLines, look, reel: true, zooms: tipZooms, title: '해석 약해도\n{주제·제목} 맞히는 법'}} />
    ))}
    <Composition id="CoverLight" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1} defaultProps={{dark: false}} />
    <Composition id="CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1} defaultProps={{dark: true}} />
    <Composition id="ListenReel" component={Listen} fps={30} width={1080} height={1920} durationInFrames={4017}
      defaultProps={{video: 'listen.mp4', lines: listenLines, zooms: listenZooms, title: '수능 영어 듣기\n{11~15번} 안 틀리는 법',
        crop: {x: 290, y: 0, w: 1340, h: 905}, winTop: 420}} />
    <Composition id="ListenCoverLight" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: false, lines: ['듣기 {11~15번}', '이렇게 들어야', '안 틀립니다']}} />
    <Composition id="ListenCoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['듣기 {11~15번}', '이렇게 들어야', '안 틀립니다'], bg: 'cover_listen_bg.jpg'}} />
    {(['A', 'B', 'C'] as const).map((look) => (
      <Composition key={look} id={`Annot${look}`} component={Annot} fps={30} width={1080} height={1920} durationInFrames={338}
        defaultProps={{video: 'rp4_v3.mp4', look, title: '순서 문제\n{전개도}로 푸는 법', lines: annotSample.lines,
          marks: (annotSample.marks as Mark[]).filter((m) => look === 'A' ? m.kind === 'hl' : look === 'B' ? m.kind !== 'hl' && m.kind !== 'spot' : m.kind === 'hl' || m.kind === 'spot')}} />
    ))}
    <Composition id="Rp4Reel" component={Annot} fps={30} width={1080} height={1920} durationInFrames={3690}
      defaultProps={{video: 'rp4full.mp4', look: 'C', title: '순서 문제 {전개도}로\n짱 쉽게 푸는 법', marks: rp4.marks as Mark[], lines: rp4.lines, cards: rp4.cards, notes: rp4.notes, cams: rp4.cams}} />
    <Composition id="Rp4Hook" component={Annot} fps={30} width={1080} height={1920} durationInFrames={148}
      defaultProps={{video: 'rp4hook.mp4', look: 'C', title: '순서 문제 {전개도}로\n짱 쉽게 푸는 법', marks: rp4hook.marks as Mark[], lines: rp4hook.lines, cards: rp4hook.cards, notes: [], cams: rp4hook.cams}} />
    <Composition id="Rp4CoverLight" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: false, lines: ['순서 문제', '{전개도}로', '짱 쉽게 푸는 법']}} />
    <Composition id="Rp4CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['순서 문제', '{전개도}로', '짱 쉽게 푸는 법'], bg: 'cover_rp4_bg.jpg'}} />
    {(['A', 'B', 'C'] as const).map((k) => (
      <Composition key={k} id={`Rp5${k}`} component={Annot} fps={30} width={1080} height={1920} durationInFrames={3925}
        defaultProps={{video: 'rp5.mp4', look: 'C', title: '영어 해석\n{되돌아가지 않는} 법', marks: rp5s[k] as Mark[], lines: rp5s.lines, cards: [], notes: [], cams: rp5s.cams}} />
    ))}
    <Composition id="Rp5Reel" component={Annot} fps={30} width={1080} height={1920} durationInFrames={3948}
      defaultProps={{video: 'rp5.mp4', look: 'C', title: '영어 해석\n{되돌아가지 않는} 법', marks: rp5.marks as Mark[], lines: rp5.lines, cards: [], notes: [], cams: rp5.cams}} />
    <Composition id="Rp5CoverLight" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: false, lines: ['이 방법으로', '영어 문장', '{한글처럼} 읽음'], uniform: true, badge: '1'}} />
    <Composition id="Rp5CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['이 방법으로', '영어 문장', '{한글처럼} 읽음'], uniform: true, badge: '1', bg: 'cover_rp5_bg.jpg'}} />
    <Composition id="Rp5Short" component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp5short.total * 30)}
      defaultProps={{video: 'rp5short.mp4', look: 'C', title: '영어 지문\n{한 번에} 읽는 법', marks: rp5short.marks as Mark[], lines: rp5short.lines, cards: rp5short.cards, notes: [], cams: rp5short.cams}} />
    {([['A', rp5sA], ['B', rp5sB], ['C', rp5sC]] as const).map(([k, v]) => (
      <Composition key={k} id={`Rp5Test${k}`} component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.round(v.total * 30)}
        defaultProps={{video: 'rp5short.mp4', look: 'C', title: v.title, marks: v.marks as Mark[], lines: v.lines, cards: v.cards, notes: [], cams: v.cams}} />
    ))}
    <Composition id="StudyCard1" component={StudyCard} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{no: '01', head: ['노베이스의 문제 :', '했던 해석 또 함'], label: '예문',
        example: 'I met a friendly woman who speaks three different languages very well.'}} />
    <Composition id="Rp6Reel" component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp6.total * 30)}
      defaultProps={{video: 'rp6.mp4', look: 'C', title: '영어 해석\n{2배 빨리} 하는 법', titleSize: 116, marks: rp6.marks as Mark[], lines: rp6.lines, cards: rp6.cards, notes: [], cams: rp6.cams}} />
    <Composition id="Rp6TitleBand" component={Annot} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{video: 'rp6.mp4', look: 'C', title: '영어 해석\n{2배 빨리} 하는 법', titleSize: 116, marks: [], lines: [], cards: [], notes: [], cams: []}} />
    <Composition id="Rp6CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['영어 해석', '{2배 빨리}하는', '꿀팁'], uniform: true, bg: 'cover_rp6_bg.jpg'}} />
    {(['P', 'C', 'Y'] as const).map((k) => (
      <Composition key={k} id={`Rp7S${k}`} component={Annot} fps={30} width={1080} height={1920} durationInFrames={300}
        defaultProps={{video: 'rp7_v6.mp4', look: 'C', title: '순서 문제\n{추상 → 구체} 전개도', titleSize: 104, marks: rp7s.looks[k] as Mark[], lines: rp7s.lines, cards: [], notes: [], cams: rp7s.cams}} />
    ))}
    <Composition id="Rp7Reel" component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp7.total * 30)}
      defaultProps={{video: 'rp7fx.mp4', look: 'C', title: '순서 1분컷 꿀팁\n{추상 → 구체} 전개도', titleSize: 104, marks: rp7.marks as Mark[], lines: rp7.lines, cards: rp7.cards, notes: [], cams: rp7.cams, chips: rp7.chips}} />
    <Composition id="Rp7CoverDark2" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['순서 {앞, 뒤}', '헷갈릴 때', '이 방법으로', '1분컷'], uniform: true, maxSize: 200, bg: 'cover_rp7_bg.jpg'}} />
    <Composition id="Rp7CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['순서 문제', '{추상 구체}로', '1분컷 하는 법'], uniform: true, bg: 'cover_rp7_bg.jpg'}} />
    {['해석', '문풀', '독해', '내신', '공부법'].map((t, i) => (
      <Composition key={t} id={`Series${i + 1}`} component={SeriesCover} fps={30} width={1080} height={1440} durationInFrames={1} defaultProps={{topic: t}} />
    ))}
    <Composition id="Rp7Hook" component={Annot} fps={30} width={1080} height={1920} durationInFrames={351}
      defaultProps={{video: 'rp7hookfx.mp4', look: 'C', title: '순서 1분컷 꿀팁\n{추상 → 구체} 전개도', titleSize: 104, marks: rp7hook.marks as Mark[], lines: rp7hook.lines, cards: rp7hook.cards, notes: [], cams: rp7hook.cams}} />
    <Composition id="Rp8Reel" component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp8.total * 30)}
      defaultProps={{video: 'rp8bfx.mp4', look: 'C', title: '순서 {추상 구체}로\n1분컷 하는 법', titleSize: 104, marks: rp8.marks as Mark[], lines: rp8.lines, cards: rp8.cards, notes: [], cams: rp8.cams, chips: rp8.chips}} />
    <Composition id="Rp8CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['순서 문제', '{내용 비슷할 때}', '1분컷 하는 법'], uniform: true, bg: 'cover_rp7_bg.jpg'}} />
    {(['A', 'B', 'C', 'D'] as const).map((k) => <Composition key={k} id={`Rp9Thumb${k}`} component={Thumb} fps={30} width={1280} height={720} durationInFrames={1} defaultProps={{v: k}} />)}
    {([['P1', {main: '#1F3A68', mainBg: '#E4EAF4', sub: '#E39B2D', subBg: '#FBEFD9', paper: '#F5F0E6'}],
       ['P2', {main: '#2352E8', mainBg: '#E3EBFF', sub: '#FF7A1A', subBg: '#FFEBDC', paper: '#F3F1EC', grid: true}],
       ['P3', {main: '#1E6B52', mainBg: '#E1F0EA', sub: '#EE6A55', subBg: '#FCE6E1', paper: '#F7F3EA'}]] as [string, GrTheme][]).map(([id, th]) => (
      <Composition key={id} id={`Gr3${id}`} component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
        defaultProps={{theme: th, top: '예비고1 고등학생 때\n{1등급 맞는 영어 공부법}', step: 'STEP 3', head: '중학 단어 ≠ {고등} 단어', lines: [{s: 0, e: 5, text: '{address} 주소 아니고 다루다, 연설하다'}],
          els: [{s: 0.2, k: 'card', x: 70, y: 470, w: 940, size: 50, text: 'The mayor will [address] the problem.', marks: [{s: 0.7, text: '', label: '다루다', c: 'blue'}]},
            {s: 1.2, k: 'circle', x: 300, y: 1030, r: 150, text: '주소', c: 'red'}, {s: 1.5, k: 'text', x: 0, y: 985, text: 'vs', size: 72, center: true},
            {s: 1.8, k: 'circle', x: 780, y: 1030, r: 150, text: '다루다\n연설하다', c: 'blue'}] as GrEl[]}} />))}
    {(['A', 'B', 'C'] as const).map((k) => <Composition key={k} id={`Hl${k}`} component={Hl} fps={30} width={1080} height={1920} durationInFrames={240}
      defaultProps={{look: k, top: 'to.v · ing 나와도\n{문법 없이 한 방에 해석}', label: '맨 앞에 나올 때', audio: 'rp11_sample.m4a',
        chunks: [{s: 0.45, d: 1.9, text: 'To learn a new language,', gloss: '새로운 언어를 배울 건데…'}, {s: 2.4, d: 1.6, text: 'I decided', gloss: '아, 결심했다고'},
          {s: 4.7, d: 1.4, text: 'to watch movies', gloss: '영화를 보기로'}, {s: 6.3, d: 0.8, text: 'without subtitles.', gloss: '자막 없이'}] as HlChunk[],
        lines: [{s: 0.4, e: 2.4, text: '새로운 언어를 배울 건데'}, {s: 2.4, e: 4.7, text: '아 {결심했다고}'}, {s: 4.7, e: 8, text: '영화를 보기로 자막 없이'}]}} />)}
    {([['T1', {bg: '#000', c: '#16FEE8', key: '#4DA8FF'}], ['T2', {bg: '#000', c: '#7FD8FF', key: '#2F7BFF'}], ['T3', {bg: '#DDF0FF', c: '#0E1A3B', key: '#2352E8'}]] as [string, {bg: string; c: string; key: string}][]).map(([id, ts]) =>
      <Composition key={id} id={`Hl${id}`} component={Hl} fps={30} width={1080} height={1920} durationInFrames={240}
        defaultProps={{look: 'A', top: '문법 없이 해석\n{한 방에 뚫는 법}', topStyle: ts, label: '맨 앞에 나올 때',
          chunks: [{s: 0.45, d: 1.9, text: 'To learn a new language,', gloss: '새로운 언어를 배울 건데…'}, {s: 2.4, d: 1.6, text: 'I decided', gloss: '아, 결심했다고'},
            {s: 4.7, d: 1.4, text: 'to watch movies', gloss: '영화를 보기로'}, {s: 6.3, d: 0.8, text: 'without subtitles.', gloss: '자막 없이'}] as HlChunk[],
          lines: [{s: 4.7, e: 8, text: '영화를 보기로 자막 없이'}]}} />)}
    {([
      ['P1', '맨 앞에 나올 때', [['To learn a new language,', '새로운 언어를 배울 건데…'], ['I decided', '아, 결심했다고'], ['to watch movies', '영화를 보기로'], ['without subtitles.', '자막 없이']], '영화를 보기로 자막 없이'],
      ['P2', '맨 앞에 나올 때', [['Walking along the river', '강을 따라 걷는데…'], ['every morning,', '매일 아침'], ['she enjoys listening', '아, 그녀는 듣는 거 좋아한다고'], ['to her favorite music.', '좋아하는 음악을']], '그냥 걸으면서 음악 듣는다는 거'],
      ['P3', '중간에 나올 때', [['Many students', '많은 학생들이'], ['find it difficult', '어렵다고 생각하는데'], ['to understand long sentences.', '아, 긴 문장 이해하는 거를']], '아 {긴 문장 이해하는 거}를'],
    ] as [string, string, [string, string][], string][]).map(([id, label, ch, cap]) =>
      <Composition key={id} id={`Hl${id}`} component={Hl} fps={30} width={1080} height={1920} durationInFrames={150}
        defaultProps={{look: 'A', top: '문법 없이 해석\n{한 방에 뚫는 법}', label, chunks: ch.map(([text, gloss], i) => ({s: 0.2 + i * 0.9, d: 0.8, text, gloss})) as HlChunk[],
          emojis: id === 'P1' ? [{s: 3.4, name: 'bulb', x: 940, y: 860}] : id === 'P2' ? [{s: 3.4, name: 'bulb', x: 940, y: 1000}] : [{s: 2.6, name: 'bulb', x: 940, y: 860}],
          lines: [{s: 0, e: 5, text: cap}]}} />)}
    <Composition id="GrE1" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{zooms: [{s: 1.6, e: 9, z: 1.1, x: 540, y: 900}], top: '문법 없이 해석\n{한 방에 뚫는 법}', head: '', lines: [{s: 0, e: 5, text: '쌤이 문법 없이 해석 {한 방에} 뚫는 법'}],
        els: [{s: 0, k: 'text', x: 0, y: 400, text: 'to.v · ing 나오면', size: 84, center: true},
          {s: 0.3, k: 'circle', x: 210, y: 740, r: 135, text: '명사?', c: 'gray'}, {s: 0.5, k: 'circle', x: 540, y: 740, r: 135, text: '형용사?', c: 'gray'}, {s: 0.7, k: 'circle', x: 870, y: 740, r: 135, text: '부사?', c: 'gray'},
          {s: 1.0, k: 'tick', x: 210, y: 740, size: 200, type: 'x'}, {s: 1.15, k: 'tick', x: 540, y: 740, size: 200, type: 'x'}, {s: 1.3, k: 'tick', x: 870, y: 740, size: 200, type: 'x'}, {s: 1.6, k: 'text', x: 0, y: 960, text: '{덩어리}째 받아들이기!', size: 88, center: true}, {s: 1.7, k: 'emoji', name: 'bulb', x: 540, y: 1150, size: 140}] as GrEl[]}} />
    <Composition id="GrE2" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '문법 없이 해석\n{한 방에 뚫는 법}', step: '#맨 앞에 나올 때', head: '', lines: [{s: 0, e: 5, text: '뒤에랑 {이을 준비}만 하세요'}],
        els: [{s: 0, k: 'text', x: 0, y: 440, text: '뒤에랑 {이을 준비}만!', size: 88, center: true},
          {s: 0.4, k: 'circle', x: 205, y: 800, r: 150, text: '~하는\n구나', c: 'blue'}, {s: 0.7, k: 'circle', x: 540, y: 800, r: 150, text: '~할\n건데', c: 'blue'}, {s: 1.0, k: 'circle', x: 875, y: 800, r: 150, text: '~하는데', c: 'blue'},
          {s: 1.4, k: 'text', x: 0, y: 1030, text: '끊지 말고 {계속 연결}', size: 72, center: true}] as GrEl[]}} />
    <Composition id="GrE3" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '문법 없이 해석\n{한 방에 뚫는 법}', step: '#중간에 나올 때', head: '', lines: [{s: 0, e: 5, text: '앞말에 {답변하듯이} 이어 해석'}],
        els: [{s: 0, k: 'text', x: 0, y: 440, text: '앞말에 {답변하듯이}!', size: 88, center: true},
          {s: 0.4, k: 'circle', x: 290, y: 800, r: 170, text: '아~\n하는 걸', c: 'red'}, {s: 0.8, k: 'circle', x: 790, y: 800, r: 170, text: '아~\n한다고', c: 'red', spot: [1.2, 9]},
          {s: 1.3, k: 'text', x: 0, y: 1050, text: '질문 → {답변} 느낌으로', size: 72, center: true}] as GrEl[]}} />
    <Composition id="GrE4" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '문법 없이 해석\n{한 방에 뚫는 법}', step: '#한 번에 정리', head: '', lines: [{s: 0, e: 5, text: '핵심은 {덩어리 내용}을 받아들이는 것'}],
        els: [{s: 0, k: 'text', x: 0, y: 420, text: '핵심 = {덩어리} 받아들이기', size: 76, center: true},
          {s: 0.4, k: 'circle', x: 230, y: 760, r: 150, text: '맨 앞', c: 'blue'}, {s: 0.6, k: 'text', x: 420, y: 700, text: '~하는데\n~할 건데', size: 64, color: '#2352E8'},
          {s: 0.9, k: 'circle', x: 230, y: 1080, r: 150, text: '중간', c: 'red'}, {s: 1.1, k: 'text', x: 420, y: 1020, text: '아~ 하는 걸\n아~ 한다고', size: 64, color: '#E0473E'}] as GrEl[]}} />
    <Composition id="VocabCoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['영단어 아무리 외워도', '점수 안 오르는 이유', '{이걸 안해서}입니다'], uniform: true, bg: 'cover_vocab_bg.jpg'}} />
    <Composition id="Rp10CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['예비고1', '고등 {1등급} 받는', '영어 공부법'], uniform: true, bg: 'cover_rp10_bg.jpg'}} />
    {(['curve', 'ring', 'tap'] as const).map((v) => <Composition key={v} id={`Fol${v}`} component={Gr} fps={30} width={1080} height={1920} durationInFrames={90}
      defaultProps={{top: '예비고1 고등학생 때\n{1등급 맞는 영어 공부법}', head: '앞으로 올라올 {꿀팁}', lines: [{s: 0, e: 3, text: '준비하고 싶으면 쌤 {팔로우해!}'}],
        els: [{s: 0, k: 'text', x: 0, y: 520, text: '고등영어 준비는', size: 72, center: true}, {s: 0, k: 'follow', y: 660, tap: 9, avatar: 'nouve_avatar.png', name: 'nou.ve', sub: '누보영어 · 고등영어 꿀팁'},
          {s: 0.2, k: 'point', x: 560, y: 1560, v}] as GrEl[]}} />)}
    <Composition id="R12S1" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '이렇게 해석하면\n{3등급도 안 나옵니다}', head: '', lines: [{s: 0, e: 5, text: '이 문장 이렇게 해석하면 {3등급}도 어렵습니다'}],
        els: [{s: 0, k: 'card', x: 70, y: 440, w: 940, size: 56, text: 'It is no wonder that ~', marks: []},
          {s: 0.3, k: 'text', x: 0, y: 760, text: '그것은 궁금하지 않다?', size: 80, center: true, color: '#8A93A6'},
          {s: 0.8, k: 'tick', x: 540, y: 805, size: 220, type: 'x'},
          {s: 1.3, k: 'text', x: 0, y: 960, text: '{당연히} ~하다!', size: 100, center: true}] as GrEl[]}} />
    <Composition id="R12S2" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '이렇게 해석하면\n{3등급도 안 나옵니다}', step: '#① 당연히', head: '', lines: [{s: 0, e: 5, text: '다 똑같이 {당연히} ~하다'}],
        els: [{s: 0, k: 'pat', y: 430, ms: 1.2, mean: '당연히 ~하다', items: [{s: 0, text: 'It is no wonder that'}, {s: 0.3, text: 'It is natural that'}, {s: 0.6, text: 'It goes without saying that'}]},
          {s: 1.6, k: 'hlcard', y: 920, chunks: [{s: 1.6, d: 0.7, text: 'It is no wonder that', gloss: '당연히'}, {s: 2.3, d: 0.6, text: 'plants die', gloss: '식물들은 죽는다'}, {s: 2.9, d: 0.7, text: 'without sunlight.', gloss: '햇빛 없으면'}]}] as GrEl[]}} />
    <Composition id="R12S3" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '이렇게 해석하면\n{3등급도 안 나옵니다}', step: '#④ 흔히', head: '', lines: [{s: 0, e: 5, text: '그 반박이 바로 {필자 주장}'}],
        els: [{s: 0, k: 'pat', y: 430, ms: 0.9, mean: '흔히 ~하다', items: [{s: 0, text: 'It is often said'}, {s: 0.2, text: 'It is commonly believed'}, {s: 0.4, text: 'Many people think'}]},
          {s: 1.4, k: 'circle', x: 190, y: 1020, r: 130, text: '흔히\n~하다', c: 'gray'}, {s: 1.7, k: 'arrow', x: 340, y: 1016, w: 50}, {s: 1.9, k: 'circle', x: 540, y: 1020, r: 130, text: '근데\n사실은', c: 'red'}, {s: 2.2, k: 'arrow', x: 690, y: 1016, w: 50}, {s: 2.4, k: 'circle', x: 890, y: 1020, r: 130, text: '필자\n주장!', c: 'blue'}] as GrEl[]}} />
    {(['A', 'B', 'C'] as const).map((k) => <Composition key={k} id={`PD${k}`} component={PatDesign} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{look: k, n: 1, step: '당연히', items: ['It is no wonder that', 'It is natural that', 'It goes without saying that'], mean: '당연히 ~하다',
        tip: 'wonder  동사 궁금하다 / 명사 {놀라움}', caption: '다 똑같이 {당연히} 뭐뭐하다', accent: '#2352E8', accentBg: '#E8EFFF'}} />)}
    {([
      ['P1', {band: '#111', t1: '#59B5FF', t2: '#FF50BF', card: '#59B5FF', cardInk: '#fff', bullet: '#FF50BF', marker: 'rgba(255,80,191,0.45)', num: '#59B5FF', tipBg: '#FFF0F9', tipBd: '#FF50BF', tipLabel: '#FF50BF', tipKey: '#E0349F'}],
      ['P2', {band: '#111', t1: '#fff', t2: '#FF6A2B', card: '#111', cardInk: '#fff', bullet: '#FF6A2B', marker: 'rgba(255,106,43,0.45)', num: '#FF6A2B', tipBg: '#FFF2EA', tipBd: '#FF6A2B', tipLabel: '#111', tipKey: '#E5531A'}],
      ['P3', {band: '#0B1F5C', t1: '#fff', t2: '#FF9EC7', card: '#0B1F5C', cardInk: '#fff', bullet: '#FF9EC7', marker: 'rgba(255,158,199,0.6)', num: '#0B1F5C', tipBg: '#FFF0F6', tipBd: '#FF9EC7', tipLabel: '#0B1F5C', tipKey: '#E0558F'}],
    ] as [string, any][]).map(([id, pal]) => <Composition key={id} id={`PD${id}`} component={PatDesign} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{look: 'A', pal, n: 1, step: '당연히', items: ['It is no wonder that', 'It is natural that', 'It goes without saying that'], mean: '당연히 ~하다',
        tip: 'wonder  동사 궁금하다 / 명사 {놀라움}', caption: '다 똑같이 {당연히} 뭐뭐하다', accent: '#2352E8', accentBg: '#E8EFFF'}} />)}
    <Composition id="Rp13CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['영어 풀 때', '이거 모르면', '무조건 {시간 부족}함'], uniform: true, fitW: 1030, bg: 'cover_rp13_bg.jpg'}} />
    <Composition id="Rp12CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['It is no wonder that', '{궁금하지 않다?}', '이렇게 해석하면', '3등급도 안나옵니다'], uniform: true, bg: 'cover_rp12_bg.jpg'}} />
    <Composition id="Rp14CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['진짜 통하는', '시험용', '{암기법}'], uniform: true, fitW: 1030, bg: 'cover_rp14_bg.jpg'}} />
    <Composition id="Rp16CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['예비 고2', '{1등급} 받는', '영어 공부법'], uniform: true, fitW: 1000, maxSize: 220, bg: 'cover_rp16_bg.jpg'}} />
    <Composition id="Rp22CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['고등 노베이스,', '단어장 {외워봤자}', '해석 못합니다'], uniform: true, fitW: 1040, maxSize: 200, bg: 'cover_rp22_bg.jpg'}} />
    <Composition id="Rp23Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp23.total * 30)}
      defaultProps={{theme: {main: '#2F55D4', mainBg: '#E6ECFB', sub: '#C0574A', subBg: '#F8E7E4', paper: '#FFFFFF'}, top: '영어 1등급들이\n{빈칸 1분컷 하는 법}', head: '', heads: rp23.heads, audio: 'rp23_voice.m4a', els: rp23.els as GrEl[], lines: rp23.lines, capTop: 1550, stageY: 0, dimOld: true}} />
    <Composition id="Rp22Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp22.total * 30)}
      defaultProps={{theme: {main: '#2F55D4', mainBg: '#E6ECFB', sub: '#C0574A', subBg: '#F8E7E4', paper: '#FFFFFF'}, top: '단어만 외우면\n{해석 안 되는 이유}', head: '', heads: rp22.heads, audio: 'rp22_voice.m4a', els: rp22.els as GrEl[], lines: rp22.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp21Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp21.total * 30)}
      defaultProps={{theme: {main: '#2F55D4', mainBg: '#E6ECFB', sub: '#C0574A', subBg: '#F8E7E4', paper: '#FFFFFF'}, top: '수능 영어 해석 다 못해도\n{이거 보이면 정답입니다}', head: '', heads: rp21.heads, audio: 'rp21_voice.m4a', els: rp21.els as GrEl[], lines: rp21.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp20Reel" component={Wr} fps={30} width={1080} height={1920} durationInFrames={930}
      defaultProps={{video: 'rp20_cut.mp4', bg: '#F4F2EF', vcrop: [0, 0, 1.5, 720, 1.8], vy: 110, centers: [[0, 556, 514], [3.92, 538, 404], [8.88, 586, 419], [14.33, 556, 480], [18.83, 612, 432], [21.57, 548, 441], [24.79, 610, 542]], area: [50, 860, 980, 840],
        shots: [{s: 1.9, img: 'rp20pdf/p1.jpg', box: [0, 0, 1241, 900]}, {s: 4.2, img: 'rp20pdf/p2.jpg', box: [0, 110, 1241, 1000]}, {s: 9.8, img: 'rp20pdf/p4.jpg', box: [0, 110, 1241, 1210]}],
        end: 14.0}} />
    <Composition id="Rp19Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp19.total * 30)}
      defaultProps={{top: '감풀이 완전 해결하는\n{선지 분석법}', head: '', heads: rp19.heads, audio: 'rp19_voice.m4a', els: rp19.els as GrEl[], lines: rp19.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp18Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp18.total * 30)}
      defaultProps={{top: '시험에 통하는\n{진짜 암기법}', head: '', heads: rp18.heads, audio: 'rp18_voice.m4a', els: rp18.els as GrEl[], lines: rp18.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp17Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp17.total * 30)}
      defaultProps={{top: '예비 고3 겨울방학\n{영어 두 등급 UP}', head: '', heads: rp17.heads, audio: 'rp17_voice.m4a', els: rp17.els as GrEl[], lines: rp17.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp16Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp16.total * 30)}
      defaultProps={{top: '고2 겨울방학\n{영어 역전 공부법}', head: '', heads: rp16.heads, audio: 'rp16_voice.m4a', els: rp16.els as GrEl[], lines: rp16.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp15Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp15.total * 30)}
      defaultProps={{top: '초초초 노베이스\n{영어 공부법}', head: '', heads: rp15.heads, audio: 'rp15_voice.m4a', els: rp15.els as GrEl[], lines: rp15.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp14CoverHand" component={HandCover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{top: 640, font: 'pen', lines: [{text: '진짜 통하는', size: 150, rot: -1.5, dx: -20}, {text: '시험용 암기법', c: 'r', size: 190, rot: 1}, {text: '따로 있다는 거 알아?', size: 120, rot: -1, dx: 15}]}} />
    <Composition id="Rp14CoverHandB" component={HandCover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{top: 640, font: 'brush', lines: [{text: '진짜 통하는', size: 150, rot: -1.5, dx: -20}, {text: '시험용 암기법', c: 'r', size: 190, rot: 1}, {text: '따로 있다는 거 알아?', size: 120, rot: -1, dx: 15}]}} />
    <Composition id="Rp14CoverHandC" component={HandCover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{top: 640, font: 'gaegu', lines: [{text: '진짜 통하는', size: 150, rot: -1.5, dx: -20}, {text: '시험용 암기법', c: 'r', size: 190, rot: 1}, {text: '따로 있다는 거 알아?', size: 120, rot: -1, dx: 15}]}} />
    <Composition id="Rp14CoverHandD" component={HandCover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{top: 640, font: 'gamja', lines: [{text: '진짜 통하는', size: 150, rot: -1.5, dx: -20}, {text: '시험용 암기법', c: 'r', size: 190, rot: 1}, {text: '따로 있다는 거 알아?', size: 120, rot: -1, dx: 15}]}} />
    <Composition id="Rp14Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp14.total * 30)}
      defaultProps={{top: '진짜 통하는\n{시험용 암기법}', head: '', heads: rp14.heads, audio: 'rp14_voice.m4a', els: rp14.els as GrEl[], lines: rp14.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp13ReelV2" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp13v2.total * 30)}
      defaultProps={{top: '영어 시간 다 쓰고\n{틀리는 이유}', head: '', heads: rp13v2.heads, audio: 'rp13f_voice.m4a', els: rp13v2.els as GrEl[], lines: rp13v2.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp13ReelF" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp13f.total * 30)}
      defaultProps={{top: '영어 시간 다 쓰고\n{틀리는 이유}', head: '', heads: rp13f.heads, audio: 'rp13f_voice.m4a', els: rp13f.els as GrEl[], lines: rp13f.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp13ReelMy" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp13r.total * 30)}
      defaultProps={{top: '해석 다 하고도\n{틀리는 이유}', head: '', heads: rp13r.heads, audio: 'rp13r_voice.m4a', els: rp13r.els as GrEl[], lines: rp13r.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp13Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp13.total * 30)}
      defaultProps={{top: '해석 다 하고도\n{틀리는 이유}', head: '', heads: rp13.heads, audio: 'rp13_voice.m4a', els: rp13.els as GrEl[], lines: rp13.lines, capTop: 1330, stageY: 0, dimOld: true}} />
    <Composition id="Rp12Reel2" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp12b.total * 30)}
      defaultProps={{top: '영어 시험 초단골 도입부\n{짱 쉽게 해석하는 법}', head: '', heads: rp12b.heads, audio: 'rp12_voice.m4a', els: rp12b.els as GrEl[], zooms: rp12b.zooms, lines: rp12b.lines, capTop: 1300, dimOld: true}} />
    <Composition id="Rp12Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp12.total * 30)}
      defaultProps={{top: '영어 시험 초단골 도입부\n{짱 쉽게 해석하는 법}', head: '', heads: rp12.heads, audio: 'rp12_voice.m4a', els: rp12.els as GrEl[], zooms: rp12.zooms, lines: rp12.lines}} />
    <Composition id="Rp11CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['문법 없이', '영어 {한글처럼}', '해석하는 법 2'], uniform: true, bg: 'cover_rp11_bg.jpg'}} />
    <Composition id="Rp11Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp11.total * 30)}
      defaultProps={{top: '문법 없이 해석\n{한 방에 뚫는 법}', head: '', heads: rp11.heads, audio: 'rp11_voice.m4a', els: rp11.els as GrEl[], zooms: rp11.zooms, lines: rp11.lines}} />
    <Composition id="Rp10Reel" component={Gr} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp10.total * 30)}
      defaultProps={{top: '예비고1 고등학생 때\n{1등급 맞는 영어 공부법}', head: '', heads: rp10.heads, audio: 'rp10_voice.m4a', els: rp10.els as GrEl[], lines: rp10.lines}} />
    <Composition id="Gr1" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '예비고1 고등학생 때\n{1등급 맞는 영어 공부법}', head: '중학 영어 vs {고등} 영어', lines: [{s: 0, e: 5, text: '중학 영어 A여도 고등 가면 등급 {X}'}],
        els: [{s: 0.2, k: 'circle', x: 290, y: 720, r: 170, text: '중학\nA', c: 'red'}, {s: 0.5, k: 'text', x: 0, y: 675, text: 'vs', size: 80, center: true},
          {s: 0.8, k: 'circle', x: 790, y: 720, r: 170, text: '고등\n?등급', c: 'blue'}, {s: 1.4, k: 'text', x: 0, y: 1020, text: '시험 범위 기본 {5배}', size: 84, center: true}] as GrEl[]}} />
    <Composition id="Gr2" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '예비고1 고등학생 때\n{1등급 맞는 영어 공부법}', step: 'STEP 1', head: '문법 끝판왕 잡기', lines: [{s: 0, e: 5, text: '처음 보는 문장도 {구조}가 보이게'}],
        els: [{s: 0.2, k: 'card', x: 70, y: 430, w: 940, size: 46, text: 'The policy [that we approved] [will affect] residents.',
            marks: [{s: 0.7, text: '', label: '꾸밈 (관계절)', c: 'red'}, {s: 1.2, text: '', label: '진짜 동사', c: 'blue'}]},
          {s: 1.8, k: 'img', x: 390, y: 900, w: 300, src: 'book_grammarholic.jpg', cap: 'EBS 로즈리 Grammar Holic'}] as GrEl[]}} />
    <Composition id="Gr3" component={Gr} fps={30} width={1080} height={1920} durationInFrames={150}
      defaultProps={{top: '예비고1 고등학생 때\n{1등급 맞는 영어 공부법}', step: 'STEP 3', head: '중학 단어 ≠ {고등} 단어', lines: [{s: 0, e: 5, text: '{address} 주소 아니고 다루다, 연설하다'}],
        els: [{s: 0.2, k: 'card', x: 70, y: 450, w: 940, size: 50, text: 'The mayor will [address] the problem.', marks: [{s: 0.7, text: '', label: '다루다', c: 'blue'}]},
          {s: 1.2, k: 'circle', x: 300, y: 1010, r: 150, text: '주소', c: 'red'}, {s: 1.5, k: 'text', x: 0, y: 965, text: 'vs', size: 72, center: true},
          {s: 1.8, k: 'circle', x: 780, y: 1010, r: 150, text: '다루다\n연설하다', c: 'blue'}, {s: 2.4, k: 'tick', x: 300, y: 1010, size: 230, type: 'x'}, {s: 3.0, k: 'tick', x: 925, y: 860, size: 130, type: 'check'}] as GrEl[]}} />
    {(['A', 'B', 'C'] as const).map((k) => <Composition key={k} id={`Mg2${k}`} component={Mg2} fps={30} width={1080} height={1920} durationInFrames={300}
      defaultProps={{look: k, title: '고등 영어 {1등급} 공부법', steps: [{s: 0, e: 10, n: 1, key: '문법'}],
        focus: [{s: 0.3, e: 4, img: 'book_grammarholic.jpg', label: 'EBS 로즈리쌤 그래머홀릭'}, {s: 4, e: 10, text: '강의 없이\n{설명}될 때까지 반복'}],
        lines: [{s: 0, e: 4, text: '{로즈리쌤} 그래머홀릭 듣고'}, {s: 4, e: 10, text: '강의 안 보고 설명할 수 있을 때까지'}]}} />)}
    {(['A', 'B', 'C'] as const).map((k) => <Composition key={k} id={`Mg${k}`} component={Mg} fps={30} width={1080} height={1920} durationInFrames={300}
      defaultProps={{look: k, title: '고등 영어 {1등급}\n겨울방학 3가지', lines: [{s: 0, e: 10, text: '{EBS 로즈리쌤} 그래머홀릭 듣고'}],
        scenes: [{s: 0, e: 10, n: 1, key: '문법', sub: '지문 변형돼도 구조가 보이게', img: 'book_grammarholic.jpg', imgLabel: 'EBS 로즈리 Grammar Holic',
          pts: [{s: 0.6, t: '시험 때 벼락치기 {X}'}, {s: 1.2, t: '처음 보는 문장도\n{구조} 따지기'}, {s: 1.8, t: '강의 없이 {설명}될 때까지'}]}] as MgScene[]}} />)}
    <Composition id="Rp9CoverDark" component={Cover} fps={30} width={1080} height={1920} durationInFrames={1}
      defaultProps={{dark: true, lines: ['내신 영어', '{벼락치기}', '필승법'], uniform: true, bg: 'cover_rp9_bg.jpg'}} />
    <Composition id="Rp9Vo" component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.round(rp9vo.total * 30)}
      defaultProps={{video: 'rp9vofx.mp4', look: 'C', title: '내신 {벼락치기}\n필승법 3단계', titleSize: 104, marks: [] as Mark[], lines: rp9vo.lines, cards: rp9vo.cards, notes: [], cams: [], chips: rp9vo.chips,
        intro: {big: {e: 2.35, lines: ['내신 영어', '{벼락치기}', '필승법']}, e: rp9vo.chips[0].s - 0.05, head: '내신 {벼락치기}', hs: 2.35, hx: 60, hy: 430, items: [{s: 2.4, y: 580, t: '내용 숙지', sub: '좌지문 · 우해석'}, {s: 3.3, y: 715, t: '변형 문제', sub: '써먹기'}, {s: 4.2, y: 880, t: '서술형 공부', sub: '선생님 강조 · 문장 덩어리'}]}}} />
    <Composition id="Rp9Reel" component={Annot} fps={30} width={1080} height={1920} durationInFrames={Math.floor(rp9r.total * 30)}
      defaultProps={{video: 'rp9rfx.mp4', look: 'C', title: '내신 {벼락치기}\n3단계 공부법', titleSize: 104, marks: [] as Mark[], lines: rp9r.lines, cards: rp9r.cards, notes: [], cams: [], chips: rp9r.chips}} />
    <Composition id="Rp9Long" component={Rp9Long} fps={30} width={1920} height={1080} durationInFrames={Math.floor(rp9.dur * 30)}
      defaultProps={{video: 'rp9fx.mp4', lines: rp9.lines, states: rp9.states, cards: rp9.cards, chapters: rp9.chapters, patches: rp9.patches}} />
    {(['A', 'B', 'C'] as const).map((k) => (
      <Composition key={k} id={`Lf${k}`} component={LongForm} fps={30} width={1920} height={1080} durationInFrames={14850}
        defaultProps={{video: 'rp9raw.mp4', look: k, step: 1, sub: 2,
          lines: [{s: 150, e: 175, text: '한글 해석에서 {중요한 부분}을 영어에도 형광펜!'}],
          marks: [{s: 150, e: 175, kind: 'hl', x: 216, y: 123, w: 548, h: 20}, {s: 150, e: 175, kind: 'hl', x: 216, y: 157, w: 548, h: 20}, {s: 150, e: 175, kind: 'box', x: 806, y: 90, w: 280, h: 100}] as LFMark[],
          card: {s: 150, e: 175, label: '1단계 ③', text: '한글에서 중요 → \n영어에도 {형광펜}'}}} />
    ))}
    <Composition id="EmoReel" component={Emo} fps={FPS} width={1080} height={1920} durationInFrames={568}
      defaultProps={{video: 'rp_base.mp4', cues: [
        // clip 1: 혹시 올해 수능봐..? / 그렇다면 이 릴스가 / 수능 전 최고의 기회
        {from: 0.1, to: 3.3, code: '1f914', x: 540, y: 1370, size: 380},
        {from: 3.3, to: 5.3, code: '1f440', x: 540, y: 1370, size: 380},
        {from: 5.3, to: 8.17, code: '1f929', x: 540, y: 1370, size: 400},
        {from: 6.3, to: 8.17, code: '2728', x: 930, y: 380, size: 170, tilt: 12},
        // clip 2: 영어 모고 풀 때 / 지문 대충 알겠는데도
        {from: 8.27, to: 10.8, code: '1f913', x: 540, y: 1230, size: 380},
        {from: 10.8, to: 13.23, code: '1f605', x: 540, y: 1230, size: 380},
        // clip 3: 선지 해석 어렵거나 / 이해 안 돼서 / 틀린 적 있지?!
        {from: 13.33, to: 15.7, code: '1f635_200d_1f4ab', x: 540, y: 1260, size: 380},
        {from: 15.7, to: 18.93, code: '1f62d', x: 540, y: 1260, size: 400},
      ]}} />
    <Composition id="DoodleReel" component={Emo} fps={FPS} width={1080} height={1920} durationInFrames={2003}
      defaultProps={{video: 'rp_base.mp4', cues: [
        // timings follow the narration (word times from the voice track)
        // 1 혹시 올해 수능 봐? 그렇다면 이 릴스가 수능 전 최고의 기회가 될 거야
        {from: 0.1, to: 4.5, mood: 'think', x: 540, y: 1420, size: 640, next: true},
        {from: 4.5, to: 6.7, mood: 'look', x: 540, y: 1420, size: 640, cont: true, next: true},
        {from: 6.7, to: 9.8, mood: 'excited', x: 540, y: 1420, size: 640, cont: true},
        // 2 영어 모의고사 풀 때 지문 대충 알겠는데도
        {from: 9.9, to: 12.2, mood: 'study', x: 540, y: 1300, size: 640, next: true},
        {from: 12.2, to: 14.9, mood: 'sweat', x: 540, y: 1300, size: 640, cont: true},
        // 3 선지 해석 어렵거나 이해 안 돼서 틀린 적 있지
        {from: 15.0, to: 19.8, mood: 'dizzy', x: 540, y: 1330, size: 640, next: true},
        {from: 19.8, to: 21.77, mood: 'cry', x: 540, y: 1330, size: 640, cont: true},
        // 4 그게 다 선지 비유적 의미나 관용구를 몰라서 그래
        {from: 21.87, to: 23.8, mood: 'look', x: 540, y: 1420, size: 600, next: true},
        {from: 23.8, to: 26.97, mood: 'sweat', x: 540, y: 1420, size: 600, cont: true},
        // 5 영어 선지는 이게 답이려면 지문에 나와야 하는 내용을 역추적할 수 있으면 절대 안 틀리거든
        {from: 27.07, to: 32.2, mood: 'study', x: 540, y: 1390, size: 600, next: true},
        {from: 32.2, to: 35.6, mood: 'excited', x: 540, y: 1390, size: 600, cont: true},
        // 6-8 13년차 영쌤인 누보쌤이 ... 문제 훨씬 쉽고 빠르게 풀릴 거야: the booklet flips
        {from: 35.7, to: 42.8, pdf: {first: 0, every: 1.0}, x: 540, y: 1140, size: 580},
        {from: 42.8, to: 48.97, pdf: {first: 7, every: 1.0}, x: 540, y: 1265, size: 480},
        {from: 48.97, to: 54.43, pdf: {first: 5, every: 1.0}, x: 540, y: 930, size: 400},
        // 8b 쌤도 수많은 사람들도 우리 수험생들을 응원하고 있으니 수능 대박나자
        {from: 54.53, to: 60.63, mood: 'win', x: 540, y: 1330, size: 640},
        // 9 자료 받을 친구들은 쌤 팔로우하고 댓글에 선지완성 적어줘
        {from: 60.73, to: 66.73, mood: 'look', x: 540, y: 1330, size: 600},
      ]}} />
    <Composition id="PaperFull" component={Paper} fps={FPS} width={1080} height={1920} durationInFrames={982}
      defaultProps={{video: 'imb_full.mp4', title: ['기말 역전하는', '4주 플래너'], lines: paperLines}} />
    <Composition id="PaperSample" component={Paper} fps={FPS} width={1080} height={1920} durationInFrames={445}
      defaultProps={{video: 'imb_sample.mp4', title: ['기말 역전하는', '4주 플래너'], lines: [
        {s: 0.0, e: 1.7, text: '{기말 역전}하고 싶은데'},
        {s: 1.7, e: 3.34, text: '어떻게 공부해야 되는지 모르겠는'},
        {s: 3.34, e: 4.35, text: '학생들 [주목!]'},
        {s: 4.4, e: 6.76, text: '{13년차} 영어쌤인 제가'},
        {s: 6.76, e: 8.74, text: '[주차별 공부법]'},
        {s: 8.74, e: 10.0, text: '<시험 포인트>'},
        {s: 10.0, e: 10.95, text: '{오답 노트}'},
        {s: 10.95, e: 12.34, text: '내용 기억하는 데 ((꼭 필요한))'},
        {s: 12.34, e: 14.8, text: '[전개도 작성법]에다가'},
      ]}} />
    <Composition id="Ep4" component={Main} fps={FPS} width={1920} height={1080}
      durationInFrames={Math.round(ep4.total * FPS)}
      defaultProps={{scenes: ep4.scenes as Scene[], chapters: ep4.chapters, total: ep4.total, segments: ep4Transcript as Segment[],
        captions: ep4Captions, fx: ep4Fx as Fx[]}} />
    <Composition id="Ep3" component={Main} fps={FPS} width={1920} height={1080}
      durationInFrames={Math.round(ep3.total * FPS)}
      defaultProps={{scenes: ep3.scenes as Scene[], chapters: ep3.chapters, total: ep3.total, segments: ep3Transcript as Segment[],
        captions: ep3Captions, emph: EP3_EMPH}} />
    <Composition id="Reel" component={Reel} fps={FPS} width={1080} height={1920}
      durationInFrames={Math.round(REEL_TOTAL * FPS)} />
    <Composition id="Captioned" component={Captioned} fps={FPS} width={1080} height={1920}
      durationInFrames={Math.round(CAPTIONED_TOTAL * FPS)} />
  </>
);

const SHORTS: {id: string; props: ShortProps}[] = [
  {id: 'Short2', props: {video: 'ep3_final.mp4', parts: [[58.98, 97.67]], hook: ['영어 듣기,', '다 안 들려도 전략을 알면 풀립니다'], intro: 3.2,
    captions: ep3Captions, emph: EP3_EMPH}},
  {id: 'Short3', props: {video: 'ep2_final.mp4', parts: [[394.68, 401.28], [403.57, 408.34], [412.48, 419.06], [451.88, 461.87], [462.1, 476.18], [476.43, 480.98], [494.3, 497.34], [500.81, 502.76], [508.06, 513.54], [516.28, 520.43], [530.06, 534.73], [553.3, 660.2]], hook: ['영어 해석 하나도 안 되는', '핵노베이스 1등급 만든 해석법'], intro: 3.6,
    segments: ep2Transcript as Segment[], emph: EP2_EMPH}},
  {id: 'Short3b', props: {video: 'ep2_final.mp4', parts: [[720.47, 726.16], [726.13, 730.94], [755.55, 758.89], [787.27, 791.4], [793.01, 799.98], [827.16, 833.43], [836.47, 843.18], [867.18, 871.45], [887.36, 891.54], [906.68, 916.16]], hook: ['영어 해석 하나도 안 되는', '핵노베이스 1등급 만든 해석법'],
    segments: ep2Transcript as Segment[], emph: EP2_EMPH}},
  {id: 'Short4', props: {video: 'ep3_final.mp4', parts: [[280.77, 284.77], [291.97, 349.07]], hook: ['수능 어법 10년치 분석해봤더니', '정답 선지는 이거였습니다'], intro: 3, endCard: 'follow',
    captions: ep3Captions, emph: EP3_EMPH}},
];
