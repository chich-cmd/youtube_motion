"""Fast transcription (faster-whisper) -> tr_<key>.json in the same format as tr.py."""
import subprocess, sys, json, numpy as np
from faster_whisper import WhisperModel
f, key = sys.argv[1], sys.argv[2]
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
m = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4)
seg, _ = m.transcribe(a, language='ko', word_timestamps=True)
out = {key: [{'s': s.start, 'e': s.end, 't': s.text, 'w': [[w.start, w.end, w.word] for w in s.words]} for s in seg]}
json.dump(out, open(f'tr_{key}.json', 'w'), ensure_ascii=False)
for s in out[key]: print(f"{s['s']:.1f}-{s['e']:.1f}", s['t'])
