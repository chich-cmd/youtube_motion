"""Teacher's own recording: trim tail noise, constant gain only."""
import subprocess, numpy as np, json
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'src/r1.m4a', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
y = x[:int(121.9 * SR)].copy(); r = int(0.012 * SR); y[-r:] *= np.linspace(1, 0, r)
y = y * (10 ** (-1 / 20) / np.abs(y).max())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', 'voice_r1.wav'], input=y.astype(np.float32).tobytes(), check=True)
json.dump([['r1', 0.0, 121.9, 0.0]], open('segs_r.json', 'w'))
