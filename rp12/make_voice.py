"""Assemble the voice from source clips (no processing except a constant gain): list of (clip, start, end)."""
import subprocess, numpy as np, json
SR = 48000
SEGS = [['v1', 0.0, 3.45], ['v2', 0.0, 6.27], ['v1', 8.2, 14.45], ['v1', 15.18, 107.72], ['v1', 110.96, 999]]
src = {k: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'src/{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32) for k in ('v1', 'v2')}
out, r, t0, M = [], int(0.012 * SR), 0.0, []
for k, a, b in SEGS:
    x = src[k]; b = min(b, len(x) / SR)
    seg = x[int(a * SR):int(b * SR)].copy(); seg[:r] *= np.linspace(0, 1, r); seg[-r:] *= np.linspace(1, 0, r)
    M.append([k, a, b, round(t0, 4)]); out.append(seg); t0 += len(seg) / SR
y = np.concatenate(out) * 10 ** (8 / 20)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice_ln.wav'], input=y.astype(np.float32).tobytes(), check=True)
json.dump(M, open('segs.json', 'w'))
print('total', round(t0, 2), 'peak', round(20 * np.log10(np.abs(y).max()), 1))
