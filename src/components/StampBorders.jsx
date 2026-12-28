import React, { useEffect, useRef } from 'react'

// Exact left & right stamp sequences matching jackiezhang.co.za
// 1: JnX4DQ93 (Chinese calligraphy)
// 2: RYvnMMGE (ramen bowl seal)
// 3: zs8DG1Zf (browser cursor)
// 4: X8TlTAmf (floral botanical)
// 5: J4bjhr8z (owl on branch)
// 6: 2LGPmWLU (diamond flower filled)
// 7: jvHISkS7 (diamond flower outline)
// 8: z0ha6Cap (maneki-neko / lucky cat / axe emblem)

const LEFT_SEQUENCE = [1, 2, 3, 4, 5, 6, 7, 8]
const RIGHT_SEQUENCE = [1, 4, 5, 8, 3, 7, 2, 6]
const REPEAT_COUNT = 12 // 96 tiles (~5,856px tall) covers full 0.5x parallax scroll

export function StampBorders() {
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  const leftTiles = Array.from({ length: REPEAT_COUNT }, () => LEFT_SEQUENCE).flat()
  const rightTiles = Array.from({ length: REPEAT_COUNT }, () => RIGHT_SEQUENCE).flat()

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let ticking = false
    const update = () => {
      ticking = false
      const offset = Math.round(window.scrollY * -0.5 * 100) / 100
      const transform = `translate3d(0, ${offset}px, 0)`
      if (leftRef.current) leftRef.current.style.transform = transform
      if (rightRef.current) rightRef.current.style.transform = transform
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 bottom-0 z-40 hidden sm:block overflow-hidden select-none w-[36px] md:w-[44px] lg:w-[57px]"
      >
        <div
          ref={leftRef}
          className="flex flex-col gap-[4px] will-change-transform"
        >
          {leftTiles.map((num, idx) => (
            <img
              key={`l-${idx}`}
              src={`/assets/stamp_${num}.png`}
              alt=""
              className="burgundy-tint w-[36px] h-[36px] md:w-[44px] md:h-[44px] lg:w-[57px] lg:h-[57px] shrink-0 object-contain block"
              draggable={false}
            />
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 bottom-0 z-40 hidden sm:block overflow-hidden select-none w-[36px] md:w-[44px] lg:w-[57px]"
      >
        <div
          ref={rightRef}
          className="flex flex-col gap-[4px] will-change-transform"
        >
          {rightTiles.map((num, idx) => (
            <img
              key={`r-${idx}`}
              src={`/assets/stamp_${num}.png`}
              alt=""
              className="burgundy-tint w-[36px] h-[36px] md:w-[44px] md:h-[44px] lg:w-[57px] lg:h-[57px] shrink-0 object-contain block"
              draggable={false}
            />
          ))}
        </div>
      </div>
    </>
  )
}
