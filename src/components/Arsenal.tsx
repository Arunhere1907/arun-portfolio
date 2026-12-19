import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createHelix, type HelixItem } from '../lib/helix'
import './Arsenal.css'

gsap.registerPlugin(ScrollTrigger)

export type ArsenalTile = { label: string; cat: string }

const PIN_LEN = '+=500%' // scroll distance while the section is pinned

export default function Arsenal({ tiles }: { tiles: ArsenalTile[] }) {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const tileEls = useRef<(HTMLDivElement | null)[]>([])

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items: HelixItem[] = tiles.map((_, i) => {
      const el = tileEls.current[i] as HTMLElement
      return { el, front: el.children[0] as HTMLElement, back: el.children[1] as HTMLElement }
    })
    const helix = createHelix(stage.current as HTMLElement, items)

    const ctx = gsap.context(() => {
      helix.measure()
      helix.update(0)
      ScrollTrigger.create({
        id: 'spiral',
        trigger: root.current,
        start: 'top top',
        end: PIN_LEN,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => helix.update(self.progress),
        onRefresh: (self) => {
          helix.measure()
          helix.update(self.progress)
        },
      })
    }, root)

    return () => ctx.revert()
  }, [tiles])

  return (
    <section id="arsenal" ref={root} className="arsenal" aria-label="Technical arsenal">
      <div className="arsenal__stage" ref={stage}>
        <div className="arsenal__helix">
          {tiles.map((t, i) => (
            <div
              key={t.label}
              className="arsenal__tile"
              style={{ '--chars': t.label.length } as React.CSSProperties}
              ref={(el) => {
                tileEls.current[i] = el
              }}
            >
              <div className="arsenal__face arsenal__face--front">
                <span className="arsenal__label">{t.label}</span>
                <span className="arsenal__cat">{t.cat}</span>
              </div>
              <div className="arsenal__face arsenal__face--back" aria-hidden="true">
                <span className="arsenal__label">{t.label}</span>
                <span className="arsenal__cat">{t.cat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <header className="arsenal__head">
        <h2>
          Technical <em>arsenal</em>
        </h2>
        <p>scroll · the spiral turns with you</p>
      </header>
    </section>
  )
}
