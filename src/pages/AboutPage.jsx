import React, { useEffect, useRef, useState } from 'react'
import { DrishtiSignatureSvg } from '../components/HandDrawnSvgs'
import { MarqueeFooter } from '../components/MarqueeFooter'
import {
  ACHIEVEMENTS,
  COMPLIMENTS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
  QUALITIES,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from '../data/drishtiData'

const STICKY_ITEMS = [
  'a Full Stack & Python developer',
  'a Data Analyst exploring ML & RAG',
  'a mentor to 90+ students at NIELIT',
  'a 500+ LeetCode problem solver',
  'a Joint-Core event coordinator (1,000+)',
  'someone who cares about UI craft',
]

function useScrollReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  )

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return [ref, visible]
}

function InternshipCard({ item, index, isExpanded, onToggle }) {
  const [ref, visible] = useScrollReveal()
  const isTerracotta = item.surface === 'terracotta'

  return (
    <div
      ref={ref}
      className={`relative pl-[30px] sm:pl-[48px] lg:pl-[56px] ${
        index % 2 === 0 ? 'about-reveal-left' : 'about-reveal-right'
      } ${visible ? 'is-visible' : ''}`}
      style={{
        '--reveal-rot': `${item.rotate}deg`,
        '--reveal-delay': `${index * 90}ms`,
      }}
    >
      <span
        aria-hidden="true"
        className={`absolute left-[3px] sm:left-[12px] lg:left-[15px] top-[28px] sm:top-[34px] w-[16px] sm:w-[18px] h-[16px] sm:h-[18px] rounded-full border-[3px] border-[#1d1210] transition-transform duration-300 ${
          isTerracotta ? 'bg-[#f4dfe1]' : 'bg-[#7d2238]'
        } ${visible ? 'scale-100' : 'scale-0'}`}
      />

      <div
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onToggle()
          }
        }}
        aria-expanded={isExpanded}
        className={`group cursor-pointer w-full text-left rounded-[18px] sm:rounded-[20px] p-[18px] sm:p-[26px] lg:p-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-[1.015] hover:rotate-0 relative overflow-hidden ${
          isTerracotta
            ? 'bg-[#7d2238] text-[#fdf3f4] border border-[#b85a6f]/40'
            : 'bg-[#f4dfe1] text-[#1d1210] border border-[#ffeff1]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-[14px]">
          <span
            className={`stamp-badge inline-block font-pixel text-[11px] sm:text-[12px] tracking-[0.12em] px-[10px] py-[4px] border-2 rounded-[4px] uppercase ${
              visible ? 'is-visible' : 'opacity-0'
            } ${
              isTerracotta
                ? 'border-[#fdf3f4]/75 text-[#fdf3f4]'
                : 'border-[#7d2238] text-[#7d2238]'
            }`}
            style={{ '--reveal-delay': `${index * 100 + 220}ms` }}
          >
            {item.stamp}
          </span>

          <span
            className={`font-geist-mono text-[12px] ${
              isTerracotta ? 'text-[#fdf3f4]/85' : 'text-[#1d1210]/65'
            }`}
          >
            {item.period}
          </span>
        </div>

        <h3
          className={`font-serif-extra font-semibold text-[22px] sm:text-[28px] lg:text-[32px] leading-[1.12] ${
            isTerracotta ? 'text-[#fdf3f4]' : 'text-[#7d2238]'
          }`}
        >
          {item.role}
        </h3>
        <p
          className={`font-hand text-[18px] sm:text-[21px] lg:text-[22px] mt-1 ${
            isTerracotta ? 'text-[#f4dfe1]' : 'text-[#1d1210]/80'
          }`}
        >
          {item.company}
        </p>

        <p
          className={`font-averia text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.5] mt-[12px] sm:mt-[14px] ${
            isTerracotta ? 'text-[#fdf3f4]/92' : 'text-[#1d1210]/85'
          }`}
        >
          {item.summary}
        </p>

        <div
          className="grid transition-all duration-400 ease-out"
          style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
        >
          <div className="overflow-hidden">
            <ul
              className={`space-y-[8px] pt-[14px] sm:pt-[16px] mt-[12px] sm:mt-[14px] border-t border-dashed font-hand text-[16px] sm:text-[18px] lg:text-[19px] leading-[1.32] ${
                isTerracotta
                  ? 'border-[#fdf3f4]/35 text-[#fdf3f4]'
                  : 'border-[#7d2238]/35 text-[#7d2238]'
              }`}
            >
              {item.highlights.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>

            {(item.liveUrl || item.repoUrl) && (
              <div className="flex flex-wrap gap-4 pt-[12px]">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`font-geist-mono text-[12px] underline underline-offset-4 ${
                      isTerracotta ? 'text-[#f4dfe1]' : 'text-[#7d2238]'
                    }`}
                  >
                    Live Project ↗
                  </a>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`font-geist-mono text-[12px] underline underline-offset-4 ${
                      isTerracotta ? 'text-[#fdf3f4]' : 'text-[#1d1210]'
                    }`}
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-[18px]">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`font-geist-mono text-[11px] px-[10px] py-[4px] rounded-full ${
                  isTerracotta
                    ? 'bg-[#fdf3f4]/18 text-[#fdf3f4]'
                    : 'bg-[#7d2238]/12 text-[#7d2238]'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <span
            className={`font-hand text-[16px] underline underline-offset-4 ${
              isTerracotta ? 'text-[#fdf3f4]/90' : 'text-[#7d2238]'
            }`}
          >
            {isExpanded ? 'hide notes ↑' : 'read highlights ↓'}
          </span>
        </div>
      </div>
    </div>
  )
}

function QualityCard({ q, index }) {
  const [ref, visible] = useScrollReveal()
  const isTerracotta = q.surface === 'terracotta'

  return (
    <div
      ref={ref}
      className={`about-reveal rounded-[18px] p-[18px] sm:p-[24px] lg:p-[26px] shadow-[0_18px_34px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:scale-[1.03] sm:hover:scale-[1.04] hover:rotate-0 ${
        visible ? 'is-visible' : ''
      } ${
        isTerracotta
          ? 'bg-[#7d2238] text-[#fdf3f4] border border-[#b85a6f]/35'
          : 'bg-[#f4dfe1] text-[#1d1210] border border-[#ffeff1]'
      }`}
      style={{
        '--reveal-rot': `${q.rotate}deg`,
        '--reveal-delay': `${index * 75}ms`,
        '--bar-pct': q.level,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-[10px]">
        <h3
          className={`font-serif-extra font-semibold text-[23px] leading-[1.15] ${
            isTerracotta ? 'text-[#fdf3f4]' : 'text-[#7d2238]'
          }`}
        >
          {q.title}
        </h3>
        <span
          className={`font-pixel text-[12px] shrink-0 pt-1 ${
            isTerracotta ? 'text-[#f4dfe1]' : 'text-[#7d2238]/80'
          }`}
        >
          {q.label}
        </span>
      </div>

      <p
        className={`font-hand text-[19px] leading-[1.3] mb-[16px] ${
          isTerracotta ? 'text-[#fdf3f4]/92' : 'text-[#1d1210]/80'
        }`}
      >
        {q.note}
      </p>

      <div
        className={`h-[8px] w-full rounded-full overflow-hidden ${
          isTerracotta ? 'bg-[#1d1210]/25' : 'bg-[#7d2238]/18'
        }`}
      >
        <div
          className={`quality-bar-fill h-full rounded-full ${
            isTerracotta ? 'bg-[#f4dfe1]' : 'bg-[#7d2238]'
          }`}
        />
      </div>
    </div>
  )
}

export function AboutPage() {
  const [expandedIntern, setExpandedIntern] = useState(INTERNSHIPS[0].id)
  const [activeCompliment, setActiveCompliment] = useState(0)
  const [isTossing, setIsTossing] = useState(false)

  const [studiesRef, studiesVisible] = useScrollReveal()
  const [skillsRef, skillsVisible] = useScrollReveal()
  const [complimentsRef, complimentsVisible] = useScrollReveal()
  const [internHeadingRef, internHeadingVisible] = useScrollReveal()
  const [qualitiesHeadingRef, qualitiesHeadingVisible] = useScrollReveal()

  const nextCompliment = () => {
    if (isTossing) return
    setIsTossing(true)
    window.setTimeout(() => {
      setActiveCompliment((prev) => (prev + 1) % COMPLIMENTS.length)
      setIsTossing(false)
    }, 340)
  }

  const orderedCompliments = Array.from(
    { length: COMPLIMENTS.length },
    (_, offset) => COMPLIMENTS[(activeCompliment + offset) % COMPLIMENTS.length],
  )

  return (
    <main className="relative w-full px-3 sm:px-[48px] md:px-[56px] lg:px-[72px] pb-[40px]">
      {/* =========================================================
          1. TORN-EDGE GRID NOTEBOOK HERO (3D unfold entrance)
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1120px] pt-[8px] sm:pt-[12px] pb-[64px] sm:pb-[84px] lg:pb-[96px]">
        <div
          aria-hidden="true"
          className="terracotta-cover-tex absolute inset-x-[-2px] sm:inset-x-[-14px] lg:inset-x-[-18px] top-[24px] sm:top-[28px] bottom-[58px] sm:bottom-[78px] lg:bottom-[90px] rounded-[20px] sm:rounded-[24px] shadow-[0_26px_54px_rgba(0,0,0,0.55)] rotate-0 sm:-rotate-[1deg] z-0"
        />

        <div className="about-sheet-in relative z-10 w-full rounded-b-[18px] sm:rounded-b-[20px] overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.45)]">
          <div aria-hidden="true" className="torn-edge w-full" />

          <div className="relative bg-[#f4dfe1] px-[18px] sm:px-[36px] md:px-[52px] lg:px-[68px] pt-[24px] sm:pt-[30px] pb-[38px] sm:pb-[58px]">
            <div aria-hidden="true" className="paper-grid-full pointer-events-none absolute inset-0" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-[16px] sm:mb-[18px]">
                <span className="inline-block font-pixel text-[12px] sm:text-[15px] text-[#f4dfe1] bg-[#7d2238] px-[10px] py-[3px] rounded-[4px]">
                  {PROFILE.name}
                </span>
                <span className="font-hand text-[17px] sm:text-[19px] text-[#1d1210]/75">
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="font-serif-extra font-semibold text-[26px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.12] text-[#7d2238] max-w-[820px] mb-[14px] sm:mb-[18px]">
                {PROFILE.tagline}
              </h1>

              <p className="font-averia text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.55] text-[#1d1210]/82 max-w-[740px] mb-[24px] sm:mb-[30px]">
                {PROFILE.summary}
              </p>

              {/* All Online Platform Links Row */}
              <div className="flex flex-wrap gap-[8px] sm:gap-[10px] mb-[30px] sm:mb-[38px]">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-geist-mono text-[11px] sm:text-[12px] px-[10px] sm:px-[12px] py-[5px] sm:py-[6px] rounded-full bg-[#fdf3f4] border border-[#7d2238]/45 text-[#1d1210] hover:bg-[#7d2238] hover:text-[#fdf3f4] transition-colors"
                  >
                    {link.label} ↗
                  </a>
                ))}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-geist-mono text-[11px] sm:text-[12px] px-[10px] sm:px-[12px] py-[5px] sm:py-[6px] rounded-full bg-[#7d2238] text-[#fdf3f4] hover:bg-[#5b1627] transition-colors break-all sm:break-normal"
                >
                  {PROFILE.email}
                </a>
              </div>

              {/* Sticky Note + Bobbing DS Polaroid */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_210px] lg:grid-cols-[1fr_250px] gap-[32px] lg:gap-[44px] items-center">
                <div
                  className="tilt-card relative max-w-[490px] w-full bg-[#fdf3f4] px-[20px] sm:px-[32px] lg:px-[36px] pt-[30px] sm:pt-[36px] pb-[24px] sm:pb-[32px] rounded-[6px] shadow-[0_14px_28px_rgba(0,0,0,0.18)] border border-[#e4cfd2] transition-transform duration-300"
                  style={{ '--card-rot': '-1.5deg', '--hover-transform': 'rotate(0deg) scale(1.02)' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-[14px] sm:-top-[16px] left-1/2 -translate-x-1/2 w-[92px] sm:w-[108px] h-[26px] sm:h-[30px] bg-[#7d2238]/88 rotate-[2deg] shadow-sm"
                  />

                  <p className="font-hand text-[20px] sm:text-[22px] lg:text-[24px] leading-[1.2] text-[#7d2238] mb-[12px] sm:mb-[14px]">
                    Hi, I&apos;m Drishti Sharma —
                  </p>
                  <ul className="space-y-[6px] font-hand text-[17px] sm:text-[20px] lg:text-[22px] leading-[1.3] text-[#7d2238]">
                    {STICKY_ITEMS.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-center md:justify-end">
                  <div
                    className="gentle-bob bg-[#fdf3f4] p-[11px] sm:p-[12px] pb-[18px] sm:pb-[20px] rounded-[6px] shadow-[0_18px_36px_rgba(0,0,0,0.28)] border border-[#e4cfd2] w-[192px] sm:w-[212px]"
                    style={{ '--bob-rot': '3deg' }}
                  >
                    <div className="relative w-full aspect-square overflow-hidden bg-[#7d2238] rounded-[2px] flex flex-col items-center justify-center text-[#f4dfe1] p-3">
                      <div aria-hidden="true" className="paper-grid pointer-events-none absolute inset-0 opacity-20" />
                      <span className="relative z-10 font-serif-extra font-semibold text-[50px] leading-none">
                        DS
                      </span>
                      <span className="relative z-10 font-serif-extra font-semibold text-[16px] tracking-wide mt-1.5 text-center leading-tight">
                        Drishti Sharma
                      </span>
                      <span className="relative z-10 font-pixel text-[9px] tracking-[0.12em] uppercase mt-1.5">
                        23 Repos • 8.0 CGPA
                      </span>
                      <span className="relative z-10 font-geist-mono text-[10px] opacity-85 mt-1">
                        Delhi, India
                      </span>
                    </div>
                    <div className="flex justify-center pt-[12px]">
                      <DrishtiSignatureSvg className="w-[116px] h-auto" color="#7d2238" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. INTERNSHIPS — REAL EXPERIENCE TIMELINE
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[960px] pt-[12px] sm:pt-[16px] pb-[76px] sm:pb-[98px] lg:pb-[120px]">
        <img
          src="/assets/deco_godzilla.png"
          alt=""
          aria-hidden="true"
          className="desk-sticker hidden xl:block absolute -left-[92px] 2xl:-left-[136px] top-[180px] w-[82px] 2xl:w-[116px] h-auto opacity-85 pointer-events-none"
          loading="lazy"
        />
        <img
          src="https://framerusercontent.com/images/CMfmtNsS4WRTLeJcQt1lujXYM.png?width=438&height=247"
          alt=""
          aria-hidden="true"
          className="desk-sticker hidden xl:block absolute -right-[92px] 2xl:-right-[140px] top-[180px] w-[82px] 2xl:w-[122px] h-auto opacity-85 pointer-events-none"
          loading="lazy"
        />

        <div
          ref={internHeadingRef}
          className={`about-reveal text-center mb-[36px] sm:mb-[52px] ${internHeadingVisible ? 'is-visible' : ''}`}
        >
          <span className="inline-block font-pixel text-[11px] sm:text-[12px] tracking-[0.18em] text-[#d47a8d] uppercase mb-2">
            Hands-on experience
          </span>
          <h2 className="font-serif-extra font-semibold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] text-[#f4dfe1]">
            Internships
          </h2>
          <p className="font-hand text-[18px] sm:text-[20px] text-[#f4dfe1]/70 mt-2">
            Click any card to expand highlights &amp; links
          </p>
        </div>

        <div className="relative space-y-[26px] sm:space-y-[36px]">
          <div
            aria-hidden="true"
            className="absolute left-[10px] sm:left-[19px] lg:left-[23px] top-[24px] bottom-[24px] w-[2px] border-l-2 border-dashed border-[#7d2238]/55"
          />

          {INTERNSHIPS.map((item, idx) => (
            <InternshipCard
              key={item.id}
              item={item}
              index={idx}
              isExpanded={expandedIntern === item.id}
              onToggle={() =>
                setExpandedIntern((prev) => (prev === item.id ? null : item.id))
              }
            />
          ))}
        </div>
      </section>

      {/* =========================================================
          3. STUDIES & ACHIEVEMENTS — RULED STUDENT NOTEBOOK
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[960px] pb-[76px] sm:pb-[98px] lg:pb-[120px]">
        <div
          ref={studiesRef}
          className={`about-reveal relative ${studiesVisible ? 'is-visible' : ''}`}
          style={{ '--reveal-rot': '-0.8deg' }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[6px] sm:inset-x-[12px] -bottom-[8px] sm:-bottom-[10px] top-[10px] sm:top-[14px] rounded-[20px] sm:rounded-[24px] bg-[#7d2238] rotate-[0.8deg] sm:rotate-[1.4deg] shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
          />

          <div className="ruled-paper relative z-10 rounded-[18px] sm:rounded-[22px] p-[18px] sm:p-[36px] lg:p-[54px] shadow-[0_26px_54px_rgba(0,0,0,0.5)] border border-[#ffeff1] text-[#1d1210] overflow-hidden">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 bottom-0 left-[38px] lg:left-[44px] w-[2px] bg-[#7d2238]/30"
            />

            <div className="relative z-10 sm:pl-[24px] lg:pl-[28px] flex flex-wrap items-start justify-between gap-3 sm:gap-4 mb-[24px] sm:mb-[32px]">
              <div>
                <span className="font-pixel text-[11px] sm:text-[12px] tracking-[0.16em] text-[#7d2238] uppercase">
                  Academic path
                </span>
                <h2 className="font-serif-extra font-semibold text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.1] text-[#7d2238] mt-1">
                  My Studies
                </h2>
              </div>

              <span
                className={`stamp-badge inline-block font-pixel text-[10px] sm:text-[11px] tracking-[0.14em] px-[10px] sm:px-[12px] py-[5px] sm:py-[6px] border-2 border-[#7d2238] text-[#7d2238] rounded-[4px] uppercase ${
                  studiesVisible ? 'is-visible' : 'opacity-0'
                }`}
                style={{ '--reveal-delay': '260ms' }}
              >
                CGPA 8.0 / 10
              </span>
            </div>

            <div className="relative z-10 sm:pl-[24px] lg:pl-[28px] space-y-[16px] sm:space-y-[22px]">
              {EDUCATION.map((st, idx) => (
                <div
                  key={st.title}
                  className="rounded-[14px] bg-[#fdf3f4]/80 border border-[#7d2238]/20 p-[16px] sm:p-[22px] lg:p-[24px] shadow-sm transition-transform duration-300 hover:-translate-y-1"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-geist-mono text-[11px] sm:text-[12px] text-[#7d2238] font-medium">
                      {st.period}
                    </span>
                    <span className="font-pixel text-[10px] sm:text-[11px] px-[8px] py-[3px] rounded-full bg-[#7d2238] text-[#fdf3f4]">
                      {st.badge}
                    </span>
                  </div>

                  <h3 className="font-serif-extra font-semibold text-[19px] sm:text-[23px] lg:text-[26px] leading-[1.16] text-[#1d1210]">
                    {st.title}
                  </h3>
                  <p className="font-hand text-[18px] sm:text-[20px] text-[#7d2238] mt-0.5">{st.place}</p>
                  <p className="font-averia text-[14px] sm:text-[16px] leading-[1.5] text-[#1d1210]/80 mt-2">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Achievements & Certifications */}
            <div className="relative z-10 sm:pl-[24px] lg:pl-[28px] mt-[26px] sm:mt-[34px]">
              <p className="font-hand text-[20px] sm:text-[23px] text-[#7d2238] mb-[12px] sm:mb-[14px]">
                Achievements &amp; Certifications:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[14px]">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-[12px] bg-[#f4dfe1] border border-[#7d2238]/35 p-[13px] sm:p-[14px] min-w-0"
                  >
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      {ach.href ? (
                        <a
                          href={ach.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-serif-extra font-semibold text-[16px] sm:text-[18px] leading-[1.2] text-[#1d1210] hover:text-[#7d2238] underline decoration-[#7d2238]/30 underline-offset-4 break-words min-w-0"
                        >
                          {ach.title} ↗
                        </a>
                      ) : (
                        <span className="font-serif-extra font-semibold text-[16px] sm:text-[18px] leading-[1.2] text-[#1d1210] break-words min-w-0">
                          {ach.title}
                        </span>
                      )}
                      <span className="font-geist-mono text-[10px] text-[#7d2238] shrink-0">
                        {ach.period}
                      </span>
                    </div>
                    <p className="font-averia text-[13px] sm:text-[14px] text-[#1d1210]/75 mt-1">{ach.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. FULL SKILLS TOOLKIT
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1000px] pb-[76px] sm:pb-[98px] lg:pb-[120px]">
        <div
          ref={skillsRef}
          className={`about-reveal ${skillsVisible ? 'is-visible' : ''}`}
        >
          <div className="text-center mb-[32px] sm:mb-[44px]">
            <span className="inline-block font-pixel text-[11px] sm:text-[12px] tracking-[0.18em] text-[#d47a8d] uppercase mb-2">
              Dev &amp; Data Toolkit
            </span>
            <h2 className="font-serif-extra font-semibold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] text-[#f4dfe1]">
              Skills
            </h2>
          </div>

          <div className="columns-1 md:columns-2 gap-[18px] lg:gap-[24px]">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.category}
                className="tilt-card break-inside-avoid mb-[18px] lg:mb-[24px] inline-block w-full rounded-[18px] sm:rounded-[20px] bg-[#261816] border border-[#f4dfe1]/20 p-[18px] sm:p-[24px] shadow-[0_18px_34px_rgba(0,0,0,0.4)]"
                style={{
                  '--card-rot': idx % 2 === 0 ? '-0.8deg' : '0.8deg',
                  '--hover-transform': idx % 2 === 0 ? 'rotate(-0.8deg)' : 'rotate(0.8deg)',
                }}
              >
                <h3 className="font-hand text-[20px] sm:text-[22px] text-[#d47a8d] mb-[10px] sm:mb-[12px]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-[7px] sm:gap-[8px]">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-geist-mono text-[11px] sm:text-[12px] px-[9px] sm:px-[10px] py-[4px] sm:py-[5px] rounded-full bg-[#f4dfe1] text-[#1d1210] hover:bg-[#7d2238] hover:text-[#fdf3f4] transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. QUALITIES & STRENGTHS
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1000px] pb-[76px] sm:pb-[98px] lg:pb-[120px]">
        <div
          ref={qualitiesHeadingRef}
          className={`about-reveal text-center mb-[36px] sm:mb-[52px] ${qualitiesHeadingVisible ? 'is-visible' : ''}`}
        >
          <span className="inline-block font-pixel text-[11px] sm:text-[12px] tracking-[0.18em] text-[#d47a8d] uppercase mb-2">
            What I bring to the table
          </span>
          <h2 className="font-serif-extra font-semibold text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.1] text-[#f4dfe1]">
            Qualities &amp; Strengths
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px] sm:gap-[24px] lg:gap-[30px]">
          {QUALITIES.map((q, idx) => (
            <QualityCard key={q.title} q={q} index={idx} />
          ))}
        </div>
      </section>

      {/* =========================================================
          6. COMPLIMENTS RECEIVED — REAL TESTIMONIALS POSTCARD DECK
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1000px] pb-[72px] sm:pb-[96px] lg:pb-[110px]">
        <div
          ref={complimentsRef}
          className={`about-reveal text-center mb-[36px] sm:mb-[48px] ${complimentsVisible ? 'is-visible' : ''}`}
        >
          <span className="inline-block font-pixel text-[11px] sm:text-[12px] tracking-[0.18em] text-[#d47a8d] uppercase mb-2">
            Real words from mentors, HOD &amp; peers
          </span>
          <h2 className="font-serif-extra font-semibold text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.1] text-[#f4dfe1]">
            Compliments Received
          </h2>
          <p className="font-hand text-[18px] sm:text-[21px] text-[#f4dfe1]/75 mt-2">
            From NIELIT Delhi, Aakash (AESL), SIET &amp; Hackathon — click to flip through
          </p>
        </div>

        <div className="flex flex-col items-center">
          {/* CSS Grid stacked deck auto-sizes to tallest testimonial with zero clipping */}
          <div className="grid w-full max-w-[660px] mb-[24px] sm:mb-[28px] px-2 sm:px-4">
            {[...orderedCompliments].reverse().map((note, revIdx) => {
              const stackIndex = orderedCompliments.length - 1 - revIdx
              const isTop = stackIndex === 0
              const isCreamCard = note.surface
                ? note.surface === 'cream'
                : note.source === 'INTERNSHIP'

              const depthTransform =
                stackIndex === 0
                  ? `translate3d(0, 0, 0) rotate(${note.rotate * 0.7}deg) scale(1)`
                  : stackIndex === 1
                    ? 'translate3d(8px, 10px, 0) rotate(2deg) scale(0.96)'
                    : stackIndex === 2
                      ? 'translate3d(-8px, 18px, 0) rotate(-2.2deg) scale(0.92)'
                      : 'translate3d(4px, 24px, 0) rotate(1.4deg) scale(0.88)'

              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={isTop ? nextCompliment : undefined}
                  className={`col-start-1 row-start-1 relative w-full rounded-[18px] sm:rounded-[22px] p-[20px] sm:p-[30px] lg:p-[34px] text-left shadow-[0_24px_48px_rgba(0,0,0,0.5)] border flex flex-col justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isTop ? 'cursor-pointer hover:-translate-y-1' : 'pointer-events-none'
                  } ${isTop && isTossing ? 'postcard-tossing' : ''} ${
                    isCreamCard
                      ? 'bg-[#f4dfe1] text-[#1d1210] border-[#ffeff1]'
                      : 'bg-[#7d2238] text-[#fdf3f4] border-[#b85a6f]/45'
                  }`}
                  style={{
                    zIndex: orderedCompliments.length - stackIndex,
                    transform: isTop && isTossing ? undefined : depthTransform,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -top-[12px] left-1/2 -translate-x-1/2 w-[78px] sm:w-[92px] h-[22px] sm:h-[24px] -rotate-[1.5deg] shadow-sm ${
                      isCreamCard ? 'bg-[#7d2238]/85' : 'bg-[#f4dfe1]/85'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-pixel text-[10px] sm:text-[11px] tracking-[0.12em] px-[8px] sm:px-[10px] py-[4px] border-2 rounded-[4px] uppercase ${
                        isCreamCard
                          ? 'border-[#7d2238] text-[#7d2238]'
                          : 'border-[#fdf3f4]/80 text-[#fdf3f4]'
                      }`}
                    >
                      {note.stamp}
                    </span>
                    <span
                      className={`font-geist-mono text-[11px] sm:text-[12px] ${
                        isCreamCard ? 'text-[#1d1210]/60' : 'text-[#fdf3f4]/80'
                      }`}
                    >
                      {note.date}
                    </span>
                  </div>

                  <blockquote
                    className={`font-serif-italic-extra italic text-[16px] sm:text-[20px] lg:text-[22px] leading-[1.36] my-1 sm:my-2 ${
                      isCreamCard ? 'text-[#1d1210]' : 'text-[#fdf3f4]'
                    }`}
                  >
                    {note.quote}
                  </blockquote>

                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p
                        className={`font-hand text-[20px] sm:text-[22px] leading-none ${
                          isCreamCard ? 'text-[#7d2238]' : 'text-[#f4dfe1]'
                        }`}
                      >
                        — {note.by}
                      </p>
                      <p
                        className={`font-geist-mono text-[10px] sm:text-[11px] mt-1 ${
                          isCreamCard ? 'text-[#1d1210]/65' : 'text-[#fdf3f4]/80'
                        }`}
                      >
                        {note.context}
                      </p>
                    </div>

                    {isTop && (
                      <span
                        className={`font-hand text-[16px] sm:text-[17px] underline underline-offset-4 shrink-0 ${
                          isCreamCard ? 'text-[#7d2238]' : 'text-[#fdf3f4]'
                        }`}
                      >
                        next →
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-[20px] sm:mt-[26px]">
            <div className="flex items-center gap-2">
              {COMPLIMENTS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Show compliment ${idx + 1}`}
                  onClick={() => setActiveCompliment(idx)}
                  className={`cursor-pointer h-[10px] rounded-full transition-all duration-300 ${
                    idx === activeCompliment
                      ? 'w-[28px] bg-[#7d2238]'
                      : 'w-[10px] bg-[#f4dfe1]/40 hover:bg-[#f4dfe1]/75'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextCompliment}
              className="cursor-pointer font-hand text-[19px] text-[#f4dfe1] border border-[#f4dfe1]/40 hover:border-[#7d2238] hover:text-[#7d2238] px-[16px] py-[4px] rounded-full transition-colors"
            >
              shuffle note ↻
            </button>
          </div>
        </div>
      </section>

      <MarqueeFooter showSignature />
    </main>
  )
}
