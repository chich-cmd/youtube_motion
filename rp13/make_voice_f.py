"""Assemble the voice from source clips (no processing except a constant gain): list of (clip, start, end)."""
import subprocess, numpy as np, json
SR = 48000
SEGS = [['r2', 0.0, 5.75], ['r4', 0.03, 22.45], ['r2', 23.25, 90.45], ['r3', 0.03, 16.85], ['r2', 106.3, 999]]
src = {k: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'src/{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32) for k in ('r2', 'r3', 'r4')}
out, r, t0, M = [], int(0.012 * SR), 0.0, []
for k, a, b in SEGS:
    x = src[k]; b = min(b, len(x) / SR)
    seg = x[int(a * SR):int(b * SR)].copy(); seg[:r] *= np.linspace(0, 1, r); seg[-r:] *= np.linspace(1, 0, r)
    M.append([k, a, b, round(t0, 4)]); out.append(seg); t0 += len(seg) / SR
y = np.concatenate(out) ; y = y * (10 ** (-1 / 20) / np.abs(y).max())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice_f.wav'], input=y.astype(np.float32).tobytes(), check=True)
json.dump(M, open('segs_f.json', 'w'))
print('total', round(t0, 2), 'peak', round(20 * np.log10(np.abs(y).max()), 1))
