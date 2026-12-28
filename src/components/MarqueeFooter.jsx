import React from 'react'
import { PROFILE, SOCIAL_LINKS } from '../data/drishtiData'
import { DrishtiSignatureSvg } from './HandDrawnSvgs'

export function MarqueeFooter({ showSignature = true, showRetroComputer = false }) {
  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-20 w-full flex flex-col items-center pt-[24px] pb-[56px] px-4">
      {showRetroComputer && (
        <div className="mb-[44px] flex justify-center">
          <img
            src="https://framerusercontent.com/images/FRkj7J6yOqj9bBSMBJF7zdRGrY.png?width=381&height=325"
            alt="Retro computer doodle"
            className="desk-sticker w-[160px] md:w-[191px] h-auto object-contain"
          />
        </div>
      )}

      {/* Quick online platform links */}
      <div className="flex flex-wrap items-center justify-center gap-x-[18px] gap-y-[10px] max-w-[760px]">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="font-geist-mono text-[12px] text-[#f4dfe1]/75 hover:text-[#7d2238] transition-colors underline decoration-[#f4dfe1]/20 underline-offset-4 hover:decoration-[#7d2238]"
          >
            {item.label}
          </a>
        ))}
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-geist-mono text-[11px] sm:text-[12px] text-[#d47a8d] hover:text-[#f4dfe1] transition-colors underline underline-offset-4 break-all sm:break-normal text-center"
        >
          {PROFILE.email}
        </a>
      </div>

      {showSignature && (
        <div className="mt-[36px] sm:mt-[44px] flex flex-col items-center gap-2">
          <a
            href="#home"
            onClick={scrollToTop}
            className="hover:scale-105 transition-transform duration-200"
            aria-label="Back to top"
          >
            <DrishtiSignatureSvg className="w-[152px] sm:w-[172px] h-auto" color="#7d2238" />
          </a>
          <p className="font-geist-mono text-[10px] sm:text-[11px] text-[#f4dfe1]/45 text-center">
            {PROFILE.name} • {PROFILE.location}
          </p>
        </div>
      )}
    </footer>
  )
}
