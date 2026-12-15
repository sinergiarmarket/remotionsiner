"""Compone la música de fondo original del video del panel (sin derechos de terceros).

Electrónica minimalista a 100 BPM en La menor (Am - F - C - G), con estructura
que sigue al video: intro suave, tensión en "Antes", subida en el rediseño,
ritmo completo en "Ahora" y final con golpe y cola.
Además baja el volumen (ducking) cuando suena la locución.

Uso: python3 scripts/musica.py
"""
import os, wave
import numpy as np

SR = 48000
DUR = 31.5
BPM = 100
BEAT = 60 / BPM
RAIZ = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
n = int(DUR * SR)
t = np.arange(n) / SR
rng = np.random.default_rng(3)

# Momentos del video (segundos), iguales a src/panel/PanelNuevo.tsx (frames / 30)
ANTES, REDISENO, AHORA, CIERRE = 118 / 30, 303 / 30, 362 / 30, 697 / 30


def hz(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def rampa(a, b, t0, t1):
    """Curva 0→1 suave entre t0 y t1 (a = valor antes, b = valor después)."""
    x = np.clip((t - t0) / max(t1 - t0, 1e-6), 0, 1)
    x = x * x * (3 - 2 * x)
    return a + (b - a) * x


def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def nota(f, dur, forma="saw", ataque=0.01, caida=0.2):
    m = int(dur * SR); tt = np.arange(m) / SR
    if forma == "saw":
        x = sum(np.sin(2 * np.pi * f * k * tt) / k for k in range(1, 9))
    elif forma == "tri":
        x = sum(((-1) ** ((k - 1) // 2)) * np.sin(2 * np.pi * f * k * tt) / k**2 for k in (1, 3, 5, 7))
    else:
        x = np.sin(2 * np.pi * f * tt)
    e = np.ones(m)
    a = max(1, int(ataque * SR)); c = max(1, min(m, int(caida * SR)))
    e[:a] = np.linspace(0, 1, a); e[-c:] *= np.linspace(1, 0, c)
    return x * e


def poner(pista, x, inicio, gan=1.0):
    i = int(inicio * SR)
    if i >= n: return
    x = x[: n - i]
    pista[i:i + len(x)] += x * gan


# Acordes: Am, F, C, G (2 compases de 4 tiempos cada uno)
acordes = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]]
bajos = [45, 41, 36, 43]
COMPAS = 4 * BEAT

pad = np.zeros(n); bajo = np.zeros(n); arp = np.zeros(n); kick = np.zeros(n); hat = np.zeros(n)

# Pad: todo el video
ciclo = 2 * COMPAS
k = 0; s = 0.0
while s < DUR:
    for m in acordes[k % 4]:
        for det in (-0.08, 0.08):
            poner(pad, nota(hz(m) * 2 ** (det / 12), ciclo + 0.6, "saw", 0.6, 0.8), s, 0.06)
    k += 1; s += ciclo
pad = lowpass(pad, 900)

# Bajo y arpegio: desde "Antes", más intenso desde "Ahora"
paso = BEAT / 2
s = 0.0
while s < DUR:
    k = int(s // ciclo) % 4
    if s >= ANTES:
        poner(bajo, nota(hz(bajos[k]), paso * 0.9, "tri", 0.005, 0.08), s, 0.5)
    if s >= AHORA - 0.01:
        idx = int(round(s / paso)) % 4
        notas_arp = acordes[k] + [acordes[k][0] + 12]
        poner(arp, nota(hz(notas_arp[idx] + 12), paso * 0.8, "tri", 0.003, 0.15), s, 0.16)
    s += paso

# Batería: kick en cada tiempo desde "Ahora" (medio tiempo en "Antes"), hats en contratiempo
def bombo():
    m = int(0.35 * SR); tt = np.arange(m) / SR
    f = 50 + 90 * np.exp(-tt * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)

def charles():
    m = int(0.06 * SR)
    x = rng.standard_normal(m); x = x - lowpass(x, 6000)
    return x * np.exp(-np.arange(m) / SR * 70)

s = 0.0; b = 0
while s < DUR - 1.2:
    if AHORA <= s < CIERRE or (ANTES <= s < REDISENO and b % 2 == 0):
        poner(kick, bombo(), s, 0.55)
    if AHORA <= s < CIERRE:
        poner(hat, charles(), s + BEAT / 2, 0.12)
    s += BEAT; b += 1

# Subida (riser) en el rediseño y golpe en el cierre
riser = lowpass(rng.standard_normal(n), 3000) * rampa(0, 1, REDISENO, AHORA) * (t < AHORA) * 0.10
riser += np.sin(2 * np.pi * (200 + 600 * np.clip((t - REDISENO) / (AHORA - REDISENO), 0, 1)) * t) * 0.04 * ((t >= REDISENO) & (t < AHORA))

mezcla = pad * rampa(0.6, 1.0, ANTES, AHORA) + bajo + arp + kick + hat + riser
# El ritmo se apaga en el cierre y queda la cola del pad
mezcla *= rampa(1.0, 0.0, DUR - 3.5, DUR)
mezcla *= rampa(0.0, 1.0, 0, 0.8)

# Ducking: bajar la música cuando habla la voz
voz_path = os.path.join(RAIZ, "panel-locucion.wav")
with wave.open(voz_path) as w:
    v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
v = np.pad(v, (0, max(0, n - len(v))))[:n]
ventana = int(0.05 * SR)
env = np.sqrt(np.convolve(v ** 2, np.ones(ventana) / ventana, mode="same"))
activa = (env > 0.02).astype(float)
suav = int(0.25 * SR)
activa = np.convolve(activa, np.ones(suav) / suav, mode="same")
mezcla *= 1 - 0.55 * np.clip(activa * 1.5, 0, 1)

mezcla = mezcla / (np.abs(mezcla).max() + 1e-9) * 0.8
estereo = np.stack([mezcla, mezcla], 1)
with wave.open(os.path.join(RAIZ, "panel-musica.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((estereo * 32767).astype(np.int16).tobytes())
print("ok")
