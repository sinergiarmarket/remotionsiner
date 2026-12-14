"""Genera efectos de sonido originales (sin derechos de terceros) en public/audio/sfx/.

Uso: python3 scripts/sfx.py
"""
import os, wave
import numpy as np

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "sfx")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def guardar(nombre, x, pico=0.7):
    x = x / (np.abs(x).max() + 1e-9) * pico
    with wave.open(os.path.join(OUT, nombre), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def env(n, ataque, caida):
    e = np.ones(n)
    a = int(ataque * SR); c = int(caida * SR)
    e[:a] = np.linspace(0, 1, a) ** 2
    e[-c:] *= np.linspace(1, 0, c) ** 2
    return e


def filtro_barrido(ruido, f0, f1):
    """Pasa banda que barre de f0 a f1 (aprox. con FFT por bloques)."""
    n = len(ruido); bloque = 1024; out = np.zeros(n)
    for i in range(0, n, bloque // 2):
        seg = ruido[i:i + bloque]
        if len(seg) < 8: break
        f = f0 + (f1 - f0) * (i / n)
        spec = np.fft.rfft(seg * np.hanning(len(seg)))
        fr = np.fft.rfftfreq(len(seg), 1 / SR)
        spec *= np.exp(-((fr - f) / (f * 0.6)) ** 2)
        out[i:i + len(seg)] += np.fft.irfft(spec, len(seg))
    return out


# Whoosh: ruido filtrado que sube de tono
d = 0.55; n = int(d * SR)
guardar("whoosh.wav", filtro_barrido(rng.standard_normal(n), 300, 3500) * env(n, 0.3, 0.22), 0.55)

# Escaneo: barrido brillante + zumbido suave
d = 1.4; n = int(d * SR); t = np.arange(n) / SR
zumbido = np.sin(2 * np.pi * (220 + 660 * t / d) * t) * 0.25
guardar("escaneo.wav", (filtro_barrido(rng.standard_normal(n), 800, 6000) + zumbido) * env(n, 0.15, 0.4), 0.5)

# Clic / pop para etiquetas
d = 0.09; n = int(d * SR); t = np.arange(n) / SR
guardar("pop.wav", np.sin(2 * np.pi * (1400 - 6000 * t) * t) * np.exp(-t * 55), 0.5)

# Golpe final grave con brillo
d = 1.8; n = int(d * SR); t = np.arange(n) / SR
golpe = np.sin(2 * np.pi * 55 * t) * np.exp(-t * 3) + 0.35 * np.sin(2 * np.pi * 110 * t) * np.exp(-t * 4)
brillo = 0.12 * np.sin(2 * np.pi * 1760 * t) * np.exp(-t * 2.5)
guardar("golpe.wav", (golpe + brillo) * env(n, 0.004, 0.6), 0.75)
print("ok", sorted(os.listdir(OUT)))
