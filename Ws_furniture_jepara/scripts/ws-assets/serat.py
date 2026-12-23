# Tekstur serat kayu abu-abu (diwarnai di src/lib/panggung.ts) -> public/tekstur/serat.webp. Jalankan: python scripts/ws-assets/serat.py
import os
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
r = np.random.default_rng(7); N = 1024
def noise(nx, ny):  # derau halus yang menyambung di tepi
    a = r.random((ny, nx)); a = np.pad(a, ((0, 1), (0, 1)), mode='wrap')
    y = np.linspace(0, ny, N, endpoint=False); x = np.linspace(0, nx, N, endpoint=False)
    yi, xi = y.astype(int), x.astype(int); fy, fx = (y - yi)[:, None], (x - xi)[None]
    fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    return (a[yi][:, xi] * (1 - fx) + a[yi][:, xi + 1] * fx) * (1 - fy) + (a[yi + 1][:, xi] * (1 - fx) + a[yi + 1][:, xi + 1] * fx) * fy
v = np.linspace(0, 1, N, endpoint=False)[:, None]
bengkok = noise(1, 4) * 1.0 + noise(3, 8) * .16
cincin = (v * 15 + bengkok * 2.4) % 1
serat = np.where(cincin < .8, cincin / .8, (1 - cincin) / .2) ** 1.7
pori = noise(7, 512) * .6 + noise(18, 1024) * .4
g = .86 - serat * .11 - (pori - .5) * .17 + (noise(2, 7) - .5) * .14
os.makedirs(os.path.join(ROOT, 'public', 'tekstur'), exist_ok=True)
Image.fromarray((np.clip(g, 0, 1) * 255).astype('uint8')).convert('RGB').save(os.path.join(ROOT, 'public', 'tekstur', 'serat.webp'), quality=82)
