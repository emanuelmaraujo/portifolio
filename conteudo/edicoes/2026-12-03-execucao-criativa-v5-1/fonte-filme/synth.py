"""Original sound design, synthesized from scratch and synced to events logged during live capture."""
import json, wave, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).parent
SR, DUR = 48000, 38.4
N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(11)
meta = {k: json.loads((ROOT / "cap" / k / "meta.json").read_text(encoding="utf-8")) for k in ["sonda", "mare", "pulso", "pulsom"]}
OFF = {"sonda": 0.0, "mare": 10.8, "pulso": 18.05, "pulsom": 27.0}
ev = lambda clip, label: OFF[clip] + next(e["t"] for e in meta[clip]["events"] if e["label"] == label)


def put(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[: j - i] * gain
    L[i:j] += s * np.sqrt((1 - pan) / 2); R[i:j] += s * np.sqrt((1 + pan) / 2)


def env_ar(n, a, r, curve=3.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4))
    rel = np.clip((n / SR - t) / max(r, 1e-4), 0, 1)
    return e * rel ** (1 / curve)


def band_noise(dur, lo, hi, seed=0):
    """Time-varying band-limited noise; lo/hi are callables of normalized time (0..1)."""
    n = int(dur * SR); B, H = 2048, 512
    out = np.zeros(n + B); win = np.hanning(B); f = np.fft.rfftfreq(B, 1 / SR)
    g = np.random.default_rng(seed)
    for s in range(0, n, H):
        u = s / max(1, n); X = np.fft.rfft(g.standard_normal(B))
        m = ((f >= lo(u)) & (f <= hi(u))).astype(float)
        out[s:s + B] += np.fft.irfft(X * m) * win
    out = out[:n]; return out / (np.abs(out).max() + 1e-9)


def sine(freq, dur, phase=0.0):
    t = np.arange(int(dur * SR)) / SR
    return np.sin(2 * np.pi * freq * t + phase) if np.isscalar(freq) else np.sin(2 * np.pi * np.cumsum(freq) / SR + phase)


def click(t, pan=0.0, gain=0.5, bright=1.0):
    n = int(0.05 * SR); tt = np.arange(n) / SR
    s = band_noise(0.05, lambda u: 1800 * bright, lambda u: 9000 * bright, seed=int(t * 100)) * np.exp(-tt * 260)
    s += 0.6 * np.sin(2 * np.pi * 2300 * bright * tt) * np.exp(-tt * 140)
    put(s, t, pan, gain)


def tap(t, pan=0.0, gain=0.45):
    n = int(0.08 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (520 + 900 * np.exp(-tt * 60)) * tt) * np.exp(-tt * 55)
    put(s, t, pan, gain)


def whoosh(t0, t1, f0, f1, gain=0.35, pan0=0.0, pan1=0.0):
    d = t1 - t0
    lo = lambda u: (f0 + (f1 - f0) * u) * 0.55; hi = lambda u: (f0 + (f1 - f0) * u) * 1.9
    s = band_noise(d, lo, hi, seed=int(t0 * 10)) * np.sin(np.pi * np.linspace(0, 1, int(d * SR))) ** 1.6
    put(s, t0, (pan0 + pan1) / 2, gain)


def bell(t, freq, dur=1.6, gain=0.22, pan=0.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = (np.sin(2 * np.pi * freq * tt) + 0.35 * np.sin(2 * np.pi * freq * 2.76 * tt) * np.exp(-tt * 5)) * np.exp(-tt * 2.6)
    s *= np.minimum(1, tt / 0.004)
    put(s, t, pan, gain)


def thock(t, freq=92, gain=0.6):
    n = int(0.5 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * np.cumsum(freq * (1 + 1.4 * np.exp(-tt * 40))) / SR) * np.exp(-tt * 9)
    s += 0.25 * band_noise(0.5, lambda u: 200, lambda u: 2500, seed=3) * np.exp(-tt * 70)
    put(s, t, 0, gain)


def pad(t0, t1, freqs, gain=0.08, a=0.6, r=1.2, lfo=0.13):
    d = t1 - t0; n = int(d * SR); tt = np.arange(n) / SR
    s = np.zeros(n)
    for i, f in enumerate(freqs):
        s += np.sin(2 * np.pi * f * 1.0015 * tt + i) + np.sin(2 * np.pi * f * 0.9985 * tt + 2 * i)
    s *= (0.82 + 0.18 * np.sin(2 * np.pi * lfo * tt)) * env_ar(n, a, r)
    put(s / len(freqs), t0, 0, gain)


# --- bed: a quiet harmonic floor that changes colour by chapter (no music library, no samples) ---
pad(0.0, 10.4, [110, 164.8, 220], 0.075, a=0.25, r=1.0)
pad(10.2, 17.6, [98, 146.8, 196, 246.9], 0.07, a=0.9, r=1.0, lfo=0.09)
pad(17.4, 31.4, [123.5, 185, 246.9], 0.055, a=0.8, r=1.2)
pad(30.6, 35.4, [110, 164.8, 220], 0.04, a=0.7, r=1.4, lfo=0.1)   # bridge: no digital silence before the signature
put(band_noise(DUR, lambda u: 80, lambda u: 900, 77) * 0.006, 0.0)  # faint room tone under everything
pad(34.6, 38.4, [110, 164.8, 220, 277.2], 0.11, a=0.35, r=2.6, lfo=0.2)

# hook: the live wave as a faint signal + the line drawing itself
put(band_noise(1.6, lambda u: 2200, lambda u: 6000, 5) * env_ar(int(1.6 * SR), 0.05, 0.9) * 0.05, 0.0)
whoosh(1.3, 2.85, 2600, 500, 0.22, 0.2, -0.2)                         # pull back to the board
put(0.06 * sine(np.linspace(380, 760, int(1.8 * SR)), 1.8) * env_ar(int(1.8 * SR), 0.3, 0.6), 1.55)  # line draws
whoosh(3.9, 5.05, 500, 2400, 0.24)                                      # dive into SONDA

# SONDA: scene change -> rain texture; gain drag -> level follows the real gain readout
t_rain = ev("sonda", "chuva"); click(t_rain, 0.35)
dr = 10.0 - t_rain
rain = band_noise(dr, lambda u: 1400, lambda u: 7000, 21) * 0.5
drops = np.zeros(int(dr * SR)); idx = rng.integers(0, len(drops) - 600, int(dr * 38))
for i in idx: drops[i:i + 400] += rng.uniform(.2, 1) * np.exp(-np.arange(400) / 40) * rng.choice([-1, 1])
put((rain + drops * 0.5) * env_ar(len(rain), 0.25, 0.8) * 0.11, t_rain + 0.02, -0.1)
click(ev("sonda", "gain-grab"), 0.3, 0.4, 0.8); click(ev("sonda", "gain-release"), 0.3, 0.35, 0.8)
gains = np.array([p["gain"] for p in meta["sonda"]["probe"]], float)
tg0 = ev("sonda", "gain-grab") - 0.2; dg = 10.1 - tg0; ng = int(dg * SR)
gcurve = np.interp(tg0 + np.arange(ng) / SR, np.arange(len(gains)) / 30, gains)
lvl = 10 ** ((gcurve - 56) / 40)
swell = band_noise(dg, lambda u: 160, lambda u: 2400, 9) * 0.55 + 0.45 * sine(110, dg) * 0.6
put(swell * lvl * env_ar(ng, 0.15, 0.9) * 0.3, tg0)

whoosh(10.0, 11.35, 2200, 300, 0.26, 0.0, 0.25)                           # hop to MARÉ
bell(10.95, 659.3, 1.0, 0.06)

# MARÉ: tension drag spreads a low tide wash; play resolves to a lock
click(ev("mare", "tension-grab"), -0.4, 0.35, 0.7); click(ev("mare", "tension-release"), -0.4, 0.3, 0.7)
tw0 = ev("mare", "tension-grab"); tw1 = ev("mare", "play"); dw = tw1 - tw0 + 0.2
wash = band_noise(dw, lambda u: 90, lambda u: 260 + 900 * u, 33)
wash *= np.sin(np.pi * np.clip(np.linspace(0, 1.2, len(wash)), 0, 1)) ** 1.2
put(wash * 0.26, tw0, -0.15)
tp = ev("mare", "play"); click(tp, -0.25, 0.4)
lock = tp + 1.25 + 1 / 30
dsw = lock - tp
put(band_noise(dsw, lambda u: 300 + 2500 * u ** 2, lambda u: 900 + 7000 * u ** 2, 44) * np.linspace(0, 1, int(dsw * SR)) ** 2.2 * 0.16, tp)
thock(lock, 96, 0.55); bell(lock + 0.02, 659.3, 2.2, 0.12); bell(lock + 0.02, 987.8, 1.8, 0.06)

whoosh(17.2, 18.55, 2000, 320, 0.26, 0.2, -0.2)                           # hop to Pulso

# Pulso: a soft pulse under operations; clicks, approval chime, dark flip, four-node flow
bpm = 96
# the pulse yields to on-screen events: a beat within 120 ms of one would flam against its own sound (QA: 'dark' was masked)
key_events = [ev("pulso", l) for l in ["sel1", "sel2", "approve", "dark", "flow"]]
for k in range(int((26.2 - 18.6) * bpm / 60)):
    tt = 18.6 + k * 60 / bpm
    if tt < 26.2 and min(abs(tt - e) for e in key_events) > 0.12: thock(tt, 58, 0.16 if k % 4 else 0.22)
for lab, pan in [("sel1", -0.3), ("sel2", -0.3)]: click(ev("pulso", lab), pan, 0.38)
ta = ev("pulso", "approve"); click(ta, 0.0, 0.4); bell(ta + 0.05, 783.99, 1.4, 0.12); bell(ta + 0.16, 1046.5, 1.4, 0.1)
td = ev("pulso", "dark"); click(td, -0.5, 0.35); thock(td + 0.03, 72, 0.4)
put(band_noise(0.9, lambda u: 3000 * (1 - u) + 200, lambda u: 9000 * (1 - u) + 600, 55) * env_ar(int(.9 * SR), .01, .8) * 0.12, td)
tf = ev("pulso", "flow"); click(tf, -0.5, 0.35)
for i, f in enumerate([392, 493.9, 587.3, 784]): bell(tf + 0.18 + i * 0.11, f, 0.9, 0.07, -0.3 + i * 0.2)

whoosh(26.25, 27.4, 1800, 400, 0.24, 0.3, -0.3)                           # hop to mobile
for k in range(int((31.1 - 27.4) * bpm / 60)):
    thock(27.4 + k * 60 / bpm, 58, 0.13)
tap(ev("pulsom", "tap-sel1")); tap(ev("pulsom", "tap-inspect"))
whoosh(ev("pulsom", "tap-inspect"), ev("pulsom", "tap-inspect") + 0.35, 700, 1600, 0.12)
tA = ev("pulsom", "tap-approve"); tap(tA); bell(tA + 0.05, 783.99, 1.3, 0.11); bell(tA + 0.16, 1046.5, 1.3, 0.09)

whoosh(31.15, 32.45, 2400, 450, 0.22)                                     # pull back to the board
whoosh(32.95, 34.4, 400, 1600, 0.2)                                       # glide to the signature
for t, f in [(34.45, 440), (34.58, 554.4), (34.7, 659.3)]: bell(t, f, 2.4, 0.13)
thock(34.75, 110, 0.32)

mix = np.stack([L, R], 1)
fade = np.ones(N); fade[-int(1.2 * SR):] = np.linspace(1, 0, int(1.2 * SR)) ** 1.5
mix *= fade[:, None]
mix /= np.abs(mix).max() + 1e-9
mix *= 0.7
with wave.open(str(ROOT / "score-raw.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("ok", DUR)
