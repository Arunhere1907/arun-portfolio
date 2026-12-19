/* True-3D helix. Tiles sit on a cylinder, face outward (rotateY), and the browser's CSS perspective
   does the depth. A tile's place on the helix is u (0 = bottom, 1 = top); scrolling raises P (0..1)
   and slides every tile up the same fixed curve.
     u_i = P*(1+SPREAD) - (i/(N-1))*SPREAD
     a   = A0 + TURNS*2*PI*u
     x = R*sin(a)   y = (0.5-u)*STRAND_H*H   z = R*cos(a)     (z > 0 is toward the viewer)
     transform = translate3d(x,y,z) rotateY(a)                 (card normal points away from the axis)  */
export const TURNS = 2.5
export const SPREAD = 1.0
export const STRAND_H = 1.5
export const A0 = 0
export const FACE = 1        // 1 = cards face straight outward; lower = cards lean toward the viewer

export type HelixItem = { el: HTMLElement; front: HTMLElement; back: HTMLElement }

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function createHelix(stage: HTMLElement, items: HelixItem[]) {
  const N = items.length
  const last = Math.max(1, N - 1)
  let H = 0, R = 0

  const measure = () => {
    const r = stage.getBoundingClientRect()
    const small = r.width < 760
    H = r.height
    R = small ? r.width * 0.34 : Math.min(r.width * 0.26, 380)
    stage.style.perspective = `${Math.max(900, Math.min(1400, r.width * 0.9))}px`
  }

  const update = (P: number) => {
    for (let i = 0; i < N; i++) {
      const it = items[i]
      const u = P * (1 + SPREAD) - (i / last) * SPREAD
      if (u < -0.05 || u > 1.05) {
        it.front.style.opacity = '0'
        it.back.style.opacity = '0'
        continue
      }
      const a = A0 + TURNS * 2 * Math.PI * u
      const zf = (Math.cos(a) + 1) / 2
      const x = R * Math.sin(a)
      const z = R * Math.cos(a)
      const y = (0.5 - u) * STRAND_H * H
      const op = (smooth(0, 0.07, u) * smooth(0, 0.07, 1 - u) * (0.34 + 0.66 * Math.pow(zf, 1.1))).toFixed(3)
      it.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${((a * FACE * 180) / Math.PI).toFixed(2)}deg)`
      it.front.style.opacity = op
      it.back.style.opacity = op
    }
  }
  return { measure, update }
}
