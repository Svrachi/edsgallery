"""Generates paper.webp and grain.webp, the two seamless textures used across the site.
Run: python3 assets/make-textures.py   (needs numpy and pillow)"""
import os
import numpy as np
from PIL import Image

N = 512
HERE = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(11)
fy, fx = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N, indexing="ij")
freq = np.hypot(fx, fy)

def band(lo, hi, slope=1.0):
    """Noise limited to a band of frequencies. Made in the FFT, so it tiles."""
    spec = np.fft.fft2(rng.standard_normal((N, N)))
    f = np.maximum(freq, 1)
    mask = np.exp(-(freq / hi) ** 2) * (1 - np.exp(-(freq / lo) ** 2)) / f ** slope
    out = np.real(np.fft.ifft2(spec * mask))
    return out / out.std()

# Short curved fibres, wrapped round the edges
fibres = np.zeros((N, N))
for _ in range(1500):
    x, y = rng.uniform(0, N, 2)
    a = rng.uniform(0, 2 * np.pi)
    bend, amp = rng.normal(0, 0.05), rng.choice([-1, 1]) * rng.uniform(0.3, 1)
    for _ in range(int(rng.uniform(10, 42))):
        fibres[int(y) % N, int(x) % N] += amp
        x += np.cos(a); y += np.sin(a); a += bend
fibres = np.real(np.fft.ifft2(np.fft.fft2(fibres) * np.exp(-(freq / 150) ** 2)))
fibres /= fibres.std()

# Height map lit from the top left: this is what reads as tooth
height = 0.5 * band(8, 60, 1.0) + 0.9 * band(50, 190, 0.4) + 0.5 * fibres
light = (np.roll(height, 1, 0) - height) + (np.roll(height, 1, 1) - height)
light /= light.std()
paper = 246 + 4.6 * light + 0.8 * band(3, 12, 1)
Image.fromarray(np.clip(paper, 0, 255).astype("uint8")).convert("RGB").save(
    os.path.join(HERE, "paper.webp"), quality=82, method=6)

# Mid-grey grain with soft clumps, for printing over images
grain = 128 + 30 * band(60, 330, 0) + 13 * band(12, 60, 0.5)
Image.fromarray(np.clip(grain, 0, 255).astype("uint8")).convert("RGB").save(
    os.path.join(HERE, "grain.webp"), quality=78, method=6)
