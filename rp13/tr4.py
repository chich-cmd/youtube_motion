import whisper, json
m = whisper.load_model("turbo")
r = m.transcribe('src/r3.mp3', language="ko", word_timestamps=True)
out = {'r3': [{"s": s["start"], "e": s["end"], "t": s["text"], "w": [[w["start"], w["end"], w["word"]] for w in s["words"]]} for s in r["segments"]]}
json.dump(out, open('tr_r3.json', 'w'), ensure_ascii=False)
for s in out['r3']: print(f'{s["s"]:.1f}-{s["e"]:.1f}', s["t"])
