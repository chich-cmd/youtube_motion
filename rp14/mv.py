"""Assemble voice: m (main) with r1/r2 replacements; cuts at the quietest 10ms point in a search window; per-clip constant gain only."""
import subprocess, numpy as np, json
SR = 48000
src = {k: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'src/{k}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32) for k in ('m', 'r1', 'r2', 'h')}
def q(k, a, b):   # quietest point in [a,b]
    x = src[k]; h = int(0.01 * SR); i0, i1 = int(a * SR), int(b * SR)
    e = [np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(i0, i1 - h, h // 2)]
    return round((i0 + int(np.argmin(e)) * h // 2 + h // 2) / SR, 3)
L = lambda k: len(src[k]) / SR
SEGS = [['h', 0.0, L('h')], ['m', 3.2, 22.2],
        ['r1', 0.0, 9.15], ['pad', 0, 0.15], ['r2', 0.0, L('r2')], ['r1', 11.7, 19.55],
        ['m', 39.95, 61.95],
        ['r1', 19.55, L('r1')],
        ['m', 74.45, L('m')]]
src['pad'] = np.zeros(SR, np.float32)
rms = {k: np.sqrt(np.mean(v[np.abs(v) > 0.02] ** 2)) if k != 'pad' else 1 for k, v in src.items()}
G = {k: rms['m'] / rms[k] if k != 'pad' else 1 for k in src}; print('gain', {k: round(20 * np.log10(g), 1) for k, g in G.items()})
out, r, t0, M = [], int(0.012 * SR), 0.0, []
for k, a, b in SEGS:
    seg = src[k][int(a * SR):int(b * SR)].copy() * G[k]; seg[:r] *= np.linspace(0, 1, r); seg[-r:] *= np.linspace(1, 0, r)
    M.append([k, a, b, round(t0, 4)]); out.append(seg); t0 += len(seg) / SR
y = np.concatenate(out); y = y * (10 ** (-1 / 20) / np.abs(y).max())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice.wav'], input=y.astype(np.float32).tobytes(), check=True)
json.dump(M, open('segs.json', 'w')); print(M); print('total', round(t0, 2))
