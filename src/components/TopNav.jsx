import React, { useState, useEffect, useRef } from 'react'
import { PROFILE, SOCIAL_LINKS } from '../data/drishtiData'
import { NavCircleSvg, NavUnderlineSvg } from './HandDrawnSvgs'

export function TopNav({ currentPath, navigate }) {
  const [openMenu, setOpenMenu] = useState({ path: currentPath, menu: null })
  const navRef = useRef(null)

  const connectOpen = openMenu.path === currentPath && openMenu.menu === 'connect'

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu({ path: currentPath, menu: null })
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [currentPath])

  const isWork = currentPath === '/work'
  const isAbout = currentPath === '/about'

  const handleAboutClick = () => {
    navigate('/about')
  }

  const handleConnectClick = () => {
    setOpenMenu((prev) => ({
      path: currentPath,
      menu: prev.path === currentPath && prev.menu === 'connect' ? null : 'connect',
    }))
  }

  return (
    <header
      id="home"
      ref={navRef}
      className="relative z-50 w-full flex justify-center px-3 pt-[44px] sm:pt-[64px] md:pt-[84px] lg:pt-[92px] pb-[36px] sm:pb-[56px] md:pb-[72px] lg:pb-[78px]"
    >
      <nav
        aria-label="Primary Navigation"
        className="relative flex items-center gap-[18px] sm:gap-[32px] md:gap-[42px] lg:gap-[46px] text-[#f4dfe1] font-hand text-[19px] sm:text-[21px] md:text-[22px] leading-[1.2]"
      >
        {/* Home Smiley Icon */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            navigate('/')
          }}
          aria-label="Home"
          className="relative inline-flex items-center justify-center mr-[4px] sm:mr-[12px] md:mr-[18px] hover:scale-110 transition-transform duration-200 shrink-0"
        >
          <img
            src="/assets/nav_bunny.png"
            alt="Bunny home button"
            className="w-[54px] h-[54px] sm:w-[66px] sm:h-[66px] md:w-[76px] md:h-[76px] object-contain -translate-y-[12px] sm:-translate-y-[18px] md:-translate-y-[22px]"
            draggable={false}
          />
          {isAbout && (
            <>
              <img
                src="/assets/nav_about.png"
                alt=""
                aria-hidden="true"
                className="sparkle-in pointer-events-none absolute -top-[18px] sm:-top-[26px] md:-top-[28px] -left-[12px] sm:-left-[20px] md:-left-[22px] w-[18px] h-[20px] sm:w-[24px] sm:h-[26px] md:w-[26px] md:h-[28px] object-contain"
              />
              <img
                src="/assets/nav_work.png"
                alt=""
                aria-hidden="true"
                className="sparkle-in pointer-events-none absolute -top-[22px] sm:-top-[30px] md:-top-[32px] left-[16px] sm:left-[20px] md:left-[22px] w-[18px] h-[15px] sm:w-[24px] sm:h-[20px] md:w-[26px] md:h-[21px] object-contain"
              />
              <img
                src="/assets/nav_connect.png"
                alt=""
                aria-hidden="true"
                className="sparkle-in pointer-events-none absolute bottom-[4px] sm:bottom-[2px] -right-[14px] sm:-right-[20px] md:-right-[22px] w-[16px] h-[15px] sm:w-[20px] sm:h-[19px] md:w-[22px] md:h-[21px] object-contain"
              />
            </>
          )}
        </a>

        {/* about */}
        <div className="relative flex flex-col items-center">
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault()
              handleAboutClick()
            }}
            className="relative cursor-pointer px-1 py-1 text-[#f4dfe1] hover:text-white transition-colors whitespace-nowrap"
          >
            about
            {isAbout && (
              <NavUnderlineSvg
                width={54}
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-[2px]"
              />
            )}
          </a>
        </div>

        {/* Work */}
        <a
          href="/work"
          onClick={(e) => {
            e.preventDefault()
            navigate('/work')
          }}
          className="relative px-1 py-1 text-[#f4dfe1] hover:text-white transition-colors whitespace-nowrap"
        >
          Work
          {isWork && (
            <NavUnderlineSvg
              width={54}
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-[2px]"
            />
          )}
        </a>

        {/* Connect — opens all of Drishti's real profiles & links */}
        <div className="relative flex flex-col items-center">
          {connectOpen && (
            <div className="sparkle-in absolute top-[44px] right-[-8px] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 w-[238px] max-w-[calc(100vw-24px)] rounded-[16px] bg-[#261816] border border-[#f4dfe1]/30 p-[12px] shadow-[0_22px_44px_rgba(0,0,0,0.65)] z-50 flex flex-col gap-[4px]">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 px-[10px] py-[7px] rounded-[10px] text-[#f4dfe1] hover:bg-[#7d2238] hover:text-[#fdf3f4] transition-colors group"
                >
                  <div className="flex items-center gap-[9px]">
                    {item.icon ? (
                      <img
                        src={item.icon}
                        alt=""
                        className="w-[22px] h-[22px] object-contain shrink-0"
                      />
                    ) : (
                      <span className="font-pixel text-[9px] leading-none px-[4px] py-[4px] rounded-[4px] border border-[#f4dfe1]/60 group-hover:border-[#fdf3f4] shrink-0">
                        {item.badge}
                      </span>
                    )}
                    <span className="font-hand text-[18px] leading-none">{item.label}</span>
                  </div>
                  <span className="font-geist-mono text-[10px] opacity-65">↗</span>
                </a>
              ))}

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between gap-2 mt-[4px] pt-[8px] border-t border-dashed border-[#f4dfe1]/20 px-[10px] py-[6px] rounded-[8px] text-[#d47a8d] hover:bg-[#f4dfe1] hover:text-[#1d1210] transition-colors"
              >
                <span className="font-hand text-[18px] leading-none">Email me</span>
                <span className="font-geist-mono text-[10px]">↗</span>
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={handleConnectClick}
            className="relative cursor-pointer px-1 py-1 text-[#f4dfe1] hover:text-white transition-colors whitespace-nowrap"
          >
            Connect
            {connectOpen && (
              <NavCircleSvg
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[96px] h-[44px] sm:w-[114px] sm:h-[52px]"
              />
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
