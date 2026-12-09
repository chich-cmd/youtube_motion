# 누보영어 릴스 편집 선호 (사용자 피드백 누적)

- 화면(카메라)이 많이 움직이는 것 싫어함 → 한 장면 안에서는 확대/이동 고정, 장면이 바뀔 때만 최소한으로 이동. 펀치인 줌 금지.
- 자막: 네모 검은 박스 + 흰 글씨, 한 줄(필요 시 두 줄 한 번에), 애니메이션 없음.
- 효과: 효과음, 형광펜(같은 내용 = 같은 색), 해석 태그, 가운데 결론 카드, 단계 칩 위주. 빨간 밑줄 대신 형광펜.
- 스타일 C: 스포트라이트(주변 어둡게) + 파란 형광펜.
- 음성: 띵 소리 제거, 잡음 제거, 클립 간 크기/음색 맞추기. 말 끝이 잘리지 않게 확인.
- 커버: 어두운 배경 + 흰 글씨, 세 줄 같은 크기, 강조어만 빨간색, 하단 파란 "누보영어" 배지.
- 작업 전 대사(자막) 먼저 정리해서 확인받기, 새 스타일은 시안 3개 먼저.

## Workflow
- 렌더 전에 반드시 샘플(스틸 사진)을 먼저 보내 확인받고, 승인 후에 렌더한다.

## Speed workflow (measured 2026-12-09)
- Transcribe with faster-whisper (large-v3-turbo, int8, audio decoded by ffmpeg to 16k numpy): 2.6x faster than openai-whisper, same timestamps.
- Sample stills: `node motion/stills.mjs <Comp> <outdir> 7.5,20,33 [bundleDir]` (one bundle + one browser, parallel) — 6 stills in ~6s.
- Final: render at --crf=22 --concurrency=4 with --muted, then mux audio with `-c:v copy` (no second x264 pass, saves ~35s).
- For partial edits, re-render only the changed frame range and concat instead of the whole reel.

## Exam passages (2026-12-09 feedback)
- Motion graphics must react to what the teacher is saying (badge stamps, highlighter, chips, gloss lines timed to the words) — avoid long static stretches.
- Don't place the full exam capture edge-to-edge (sides get cut, text too small). Show the capture only briefly as an establishing shot with margins,
  then re-typeset the current sentence big (serif 48–60px) in a card; earlier sentences collapse into a trail of chips (main = blue, restatements = faint '=').
- Answer choices are re-typeset big too (ring on answer, strike on trap).
