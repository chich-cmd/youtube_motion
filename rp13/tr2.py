import whisper, json
m = whisper.load_model("turbo")
r = m.transcribe('src/r1.m4a', language="ko", word_timestamps=True)
out = {'r1': [{"s": s["start"], "e": s["end"], "t": s["text"], "w": [[w["start"], w["end"], w["word"]] for w in s["words"]]} for s in r["segments"]]}
json.dump(out, open('tr_r1.json', 'w'), ensure_ascii=False)
for s in out['r1']: print(f'{s["s"]:.1f}-{s["e"]:.1f}', s["t"])
