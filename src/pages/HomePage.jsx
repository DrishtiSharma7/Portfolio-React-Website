import React, { useEffect, useRef, useState } from 'react'
import {
  CheckboxOutlineSvg,
  CheckmarkSvg,
  HandDrawnButtonBorderSvg,
  DrishtiSignatureSvg,
} from '../components/HandDrawnSvgs'
import { MarqueeFooter } from '../components/MarqueeFooter'
import { GITHUB_REPOS, PROFILE } from '../data/drishtiData'

const ROTATING_WORDS = [
  'natural',
  'easy',
  'empowering',
  'fun',
  'honest',
  'reliable',
  'thoughtful',
]

// Cutting mat ruler intentionally skips 10 just like jackiezhang.co.za
const RULER_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18]

const BELIEF_BLOCKS = [
  {
    id: 'clarity',
    noteImg:
      'https://framerusercontent.com/images/rhT0iPheLHJdGQAZ04lGqNb0I.png?scale-down-to=512&width=1088&height=851',
    noteText: 'tirelessly pursue clarity.',
    noteTextClass: 'font-hand text-[26px] sm:text-[30px] leading-[0.88] text-[#1d1210]',
    noteTransform: 'rotate(-4deg) scale(1.06)',
    leftItems: [
      {
        type: 'deco',
        src: 'https://framerusercontent.com/images/f2PEJg4oioBRT5hs3v6NNeskQ.png?width=341&height=488',
        alt: 'Lucky cat doodle',
        className: 'w-[96px] sm:w-[115px] lg:w-[132px] mx-auto lg:ml-[12%] lg:mr-0 mb-2',
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/grocify-home.jpg', caption: 'Grocify • Home' },
          { src: '/assets/projects/internshala-automation-github.jpg', caption: 'Internshala Automation • Repo' },
        ],
        className: 'w-full max-w-[385px] mx-auto lg:ml-auto lg:mr-[4%]',
        rotate: -3,
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/civicease-ai-dashboard.jpg', caption: 'CivicEase AI • Dashboard' },
          { src: '/assets/projects/marios-pizza-login.jpg', caption: "Mario's Pizza • Login" },
        ],
        className: 'w-full max-w-[400px] mx-auto lg:-ml-[2%] lg:mr-0 lg:mt-[36px]',
        rotate: 2,
      },
    ],
    rightItems: [
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/bestseller-book-analysis-powerbi.jpg', caption: 'Bestseller Analysis • Power BI' },
          { src: '/assets/projects/civicease-ai-landing.jpg', caption: 'CivicEase AI • Landing' },
        ],
        className: 'w-full max-w-[395px] mx-auto lg:ml-[2%] lg:mr-0',
        rotate: -2,
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/portfolio-v1-hero.jpg', caption: 'Portfolio v1 • Hero' },
          { src: '/assets/projects/virtual-classroom-analytics.jpg', caption: 'Virtual Classroom • Analytics' },
        ],
        className: 'w-full max-w-[385px] mx-auto lg:ml-[4%] lg:mr-0 lg:mt-[40px]',
        rotate: 3,
      },
      {
        type: 'deco',
        src: 'https://framerusercontent.com/images/EYbfG6roNwIxhPystqzDKOK4.png?width=401&height=464',
        alt: 'Flower doodle',
        className: 'w-[140px] sm:w-[180px] lg:w-[235px] mx-auto lg:ml-[8%] lg:mr-0 lg:mt-[24px]',
        rotate: 14,
      },
    ],
  },
  {
    id: 'moments',
    noteImg:
      'https://framerusercontent.com/images/m0nSd9OmKrRp1nvRHVH89tLs0mg.png?scale-down-to=512&width=993&height=846',
    noteText: 'Design for moments',
    noteTextClass:
      'font-serif-italic-extra italic font-semibold text-[23px] sm:text-[26px] leading-[1.1] text-[#1d1210]',
    noteTransform: 'rotate(3deg) scale(1.04)',
    leftItems: [
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/marios-pizza-signup.jpg', caption: "Mario's Pizza • Sign Up" },
          { src: '/assets/projects/civicease-ai-assistant.jpg', caption: 'CivicEase AI • AI Assistant' },
        ],
        className: 'w-full max-w-[368px] mx-auto lg:ml-[10%] lg:mr-0',
        rotate: 2.5,
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/dsmp-github.jpg', caption: 'DSMP • Data Science Repo' },
          { src: '/assets/projects/grocify-about.jpg', caption: 'Grocify • About' },
        ],
        className: 'w-full max-w-[400px] mx-auto lg:ml-[2%] lg:mr-0 lg:mt-[40px]',
        rotate: -4,
      },
      {
        type: 'row-decos',
        items: [
          {
            src: 'https://framerusercontent.com/images/LKbBfnsJYBIcTHb37SByXysxfM.png?width=164&height=151',
            alt: 'Small leaf doodle',
            className: 'w-[72px] sm:w-[84px] lg:w-[99px]',
          },
          {
            src: 'https://framerusercontent.com/images/PyLCiCXcTclOUzVEMcAaMR8w.png?width=302&height=300',
            alt: 'Blossom doodle',
            className: 'w-[120px] sm:w-[140px] lg:w-[182px]',
          },
        ],
      },
    ],
    rightItems: [
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/civicease-ai-schemes.jpg', caption: 'CivicEase AI • Schemes' },
          { src: '/assets/projects/bestseller-book-analysis-github.jpg', caption: 'Bestseller Analysis • GitHub' },
        ],
        className: 'w-full max-w-[380px] mx-auto lg:ml-[4%] lg:mr-0',
        rotate: -2.5,
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/grocify-contact.jpg', caption: 'Grocify • Contact' },
          { src: '/assets/projects/civicease-ai-applications.jpg', caption: 'CivicEase AI • Applications' },
        ],
        className: 'w-full max-w-[400px] mx-auto lg:ml-[2%] lg:mr-0 lg:mt-[38px]',
        rotate: 3.5,
      },
      {
        type: 'deco',
        src: 'https://framerusercontent.com/images/a4cvua7pf3dgY3RkFzwNmyByP1Y.png?width=322&height=682',
        alt: 'Hornbill doodle',
        className: 'w-[96px] sm:w-[115px] lg:w-[137px] mx-auto lg:ml-[12%] lg:mr-0 lg:mt-[24px]',
      },
    ],
  },
  {
    id: 'empower',
    noteImg:
      'https://framerusercontent.com/images/0aKOwaR29QHg04I7MHlsi9j1g4.png?scale-down-to=1024&width=1272&height=793',
    noteText: 'Software should empower.',
    noteTextClass:
      'font-geist-mono text-[20px] sm:text-[24px] leading-[1.05] text-[#1d1210]',
    noteTransform: 'rotate(5deg) scale(1.04)',
    leftItems: [
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/github-profile-drishti.jpg', caption: 'GitHub • @DrishtiSharma7' },
          { src: '/assets/projects/grocify-process.jpg', caption: 'Grocify • Process' },
        ],
        className: 'w-full max-w-[395px] mx-auto lg:ml-[6%] lg:mr-0',
        rotate: -2.5,
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/civicease-ai-document-audit.jpg', caption: 'CivicEase AI • Document Audit' },
          { src: '/assets/projects/virtual-classroom-github.jpg', caption: 'Virtual Classroom • GitHub' },
        ],
        className: 'w-full max-w-[395px] mx-auto lg:-ml-[2%] lg:mr-0 lg:mt-[40px]',
        rotate: 3,
      },
      {
        type: 'deco',
        src: 'https://framerusercontent.com/images/bvaE5Tit9l38Dd7DsufX28pGs.png?width=130&height=240',
        alt: 'Aeropress doodle',
        className: 'w-[58px] sm:w-[68px] lg:w-[78px] mx-auto lg:ml-[14%] lg:mr-0 lg:mt-[28px]',
      },
    ],
    rightItems: [
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/civicease-ai-welfare-gap.jpg', caption: 'CivicEase AI • Welfare Gap' },
          { src: '/assets/projects/grocify-shop.jpg', caption: 'Grocify • Shop' },
        ],
        className: 'w-full max-w-[395px] mx-auto lg:ml-[2%] lg:mr-0',
        rotate: 2.5,
      },
      {
        type: 'stack',
        photos: [
          { src: '/assets/projects/civicease-ai-journey.jpg', caption: 'CivicEase AI • Welfare Journey' },
          { src: '/assets/projects/civicease-ai-faq.jpg', caption: 'CivicEase AI • FAQ' },
        ],
        className: 'w-full max-w-[390px] mx-auto lg:ml-[5%] lg:mr-0 lg:mt-[40px]',
        rotate: -3,
      },
      {
        type: 'deco',
        src: 'https://framerusercontent.com/images/Y6jrcs7yZkqh9sRA4eMYaPQ96pk.png?width=408&height=326',
        alt: 'Leaf branch doodle',
        className: 'w-[140px] sm:w-[170px] lg:w-[204px] mx-auto lg:ml-[18%] lg:mr-0 lg:mt-[32px]',
      },
    ],
  },
]

// 9 featured real projects on the dark cutting mat (all link to Drishti's live demos / GitHub repos)
const CUTTING_MAT_PROJECTS = [
  { repo: GITHUB_REPOS[0], rotate: -2, surface: 'cream' }, // Virtual-Classroom
  { repo: GITHUB_REPOS[1], rotate: 1.5, surface: 'terracotta' }, // Bestseller-Book-Analysis
  { repo: GITHUB_REPOS[2], rotate: 4, surface: 'cream' }, // Internshala-Automation
  { repo: GITHUB_REPOS[3], rotate: -3.5, surface: 'terracotta' }, // ZeroRa
  { repo: GITHUB_REPOS[4], rotate: -2, surface: 'cream' }, // AnNiTi-CivicEase_AI
  { repo: GITHUB_REPOS[5], rotate: 3, surface: 'terracotta' }, // Grocify-Application
  { repo: GITHUB_REPOS[6], rotate: 2.5, surface: 'cream' }, // Portfolio-Website
  { repo: GITHUB_REPOS[8], rotate: -3, surface: 'terracotta' }, // Food-Ordering-Application
  { repo: GITHUB_REPOS[9], rotate: 2, surface: 'cream' }, // Expense-Tracker
]

const FLIP_PAGES = [
  {
    num: '01',
    bg: '#e6d0d3',
    delay: '0.36s',
    label: 'notes & drafts',
    note: 'rough sketches • ideas',
    zIndex: 28,
  },
  {
    num: '02',
    bg: '#ebd8db',
    delay: '0.50s',
    label: 'wireframes',
    note: 'keep it playful',
    zIndex: 27,
  },
  {
    num: '03',
    bg: '#f1e1e3',
    delay: '0.64s',
    label: 'explorations',
    note: 'software should feel alive',
    zIndex: 26,
  },
  {
    num: '04',
    bg: '#f8ecee',
    delay: '0.78s',
    label: 'final cut',
    note: 'welcome :)',
    zIndex: 25,
  },
]

const CHECKLIST_ITEMS = [
  { id: 'impactful', label: 'Impactful work' },
  { id: 'meaningful', label: 'Meaningful work' },
  { id: 'diverse', label: 'Diversed team of talented folks' },
]

function PhotoStack({ photos, baseRotate = 0, className = '' }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTossing, setIsTossing] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const total = photos.length
  if (total === 0) return null

  const cycleNext = () => {
    if (isTossing || total <= 1) return
    setIsTossing(true)
    window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total)
      setIsTossing(false)
    }, 320)
  }

  const ordered = Array.from({ length: total }, (_, offset) => {
    const idx = (activeIndex + offset) % total
    return { ...photos[idx], originalIndex: idx }
  }).reverse()

  return (
    <div
      className={`relative select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="grid w-full pb-[16px] sm:pb-[22px] px-[8px] sm:px-[12px]">
        {ordered.map((photo, revIdx) => {
          const stackPos = total - 1 - revIdx
          const isTop = stackPos === 0
          const dir = baseRotate >= 0 ? -1 : 1

          let tx = 0
          let ty = 0
          let rot = baseRotate
          let scale = 1

          if (stackPos === 1) {
            tx = isHovered ? dir * 22 : dir * 12
            ty = isHovered ? 12 : 9
            rot = baseRotate + dir * (isHovered ? 8.5 : 5.5)
            scale = 0.965
          } else if (stackPos === 2) {
            tx = isHovered ? -dir * 20 : -dir * 11
            ty = isHovered ? 22 : 17
            rot = baseRotate - dir * (isHovered ? 9.5 : 6.2)
            scale = 0.93
          } else if (isHovered && total > 1) {
            ty = -4
            rot = baseRotate * 0.4
            scale = 1.02
          }

          return (
            <button
              key={photo.src}
              type="button"
              onClick={isTop ? cycleNext : undefined}
              disabled={!isTop || total <= 1}
              aria-label={
                isTop
                  ? `${photo.caption} (${photo.originalIndex + 1} of ${total}). Click to see next photo.`
                  : undefined
              }
              aria-hidden={!isTop}
              tabIndex={isTop ? 0 : -1}
              className={`col-start-1 row-start-1 group relative block w-full text-left bg-[#fdf3f4] p-[7px] sm:p-[9px] pb-[10px] sm:pb-[12px] rounded-[10px] sm:rounded-[12px] border border-[#e9d4d7] shadow-[0_18px_36px_rgba(0,0,0,0.48)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isTop
                  ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4dfe1]'
                  : 'pointer-events-none'
              } ${isTop && isTossing ? 'postcard-tossing' : ''}`}
              style={{
                zIndex: total - stackPos,
                transform:
                  isTop && isTossing
                    ? undefined
                    : `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`,
                filter: isTop ? 'none' : 'brightness(0.95)',
              }}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[6px] bg-[#1d1210] border border-[#1d1210]/10">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  draggable={false}
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-[7px] sm:pt-[8px] px-[2px]">
                <span className="font-hand text-[14px] sm:text-[15px] leading-none text-[#7d2238] truncate">
                  {photo.caption}
                </span>
                <span className="shrink-0 inline-flex items-center gap-1.5 font-pixel text-[9px] sm:text-[10px] px-[6px] py-[2px] rounded-[4px] bg-[#7d2238]/12 text-[#7d2238]">
                  <span>
                    {photo.originalIndex + 1}/{total}
                  </span>
                  <span
                    className={`transition-opacity duration-200 ${
                      isHovered && isTop ? 'opacity-100' : 'opacity-50'
                    }`}
                  >
                    ↻
                  </span>
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function RenderBlockItem({ item, slice52Ref }) {
  if (item.type === 'row-decos') {
    return (
      <div className="flex items-end justify-center lg:justify-start gap-6 mt-[16px] lg:mt-[28px] lg:ml-[6%]">
        {item.items.map((d, i) => (
          <img
            key={i}
            src={d.src}
            alt={d.alt}
            className={`desk-sticker h-auto object-contain ${d.className}`}
            loading="lazy"
          />
        ))}
      </div>
    )
  }

  if (item.type === 'deco') {
    const isSlice52 = item.src.includes('EYbfG6roNwIxhPystqzDKOK4')
    return (
      <img
        ref={isSlice52 ? slice52Ref : undefined}
        src={item.src}
        alt={item.alt}
        className={`desk-sticker h-auto object-contain ${isSlice52 ? 'will-change-transform' : ''} ${item.className}`}
        style={item.rotate ? { transform: `rotate(${item.rotate}deg)` } : undefined}
        loading="lazy"
      />
    )
  }

  if (item.type === 'stack') {
    return (
      <PhotoStack
        photos={item.photos}
        baseRotate={item.rotate}
        className={item.className}
      />
    )
  }

  return (
    <div
      className={`showcase-card tilt-card cursor-pointer rounded-[12px] ${item.className}`}
      style={{
        '--card-rot': `${item.rotate}deg`,
        '--hover-transform': `rotate(${item.rotate > 0 ? item.rotate - 2 : item.rotate + 2}deg) scale(1.035)`,
      }}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.48)] rounded-[8px]"
        loading="lazy"
      />
    </div>
  )
}

/**
 * Shared 3-card belief deck transforms for each scroll phase:
 *  - 'spread': gathered triangle cluster inside the bottom sketchbook page
 *  - 'clarity': converged center stack with "tirelessly pursue clarity." on top
 *  - 'moments': shuffled stack with "Design for moments" on top
 *  - 'empower': shuffled stack with "Software should empower." on top
 */
const CARD_TRANSFORMS = {
  clarity: {
    spread: {
      transform: 'translate3d(-138px, -74px, 0) rotate(-4deg) scale(1)',
      zIndex: 30,
    },
    clarity: {
      transform: 'translate3d(0px, -8px, 0) rotate(-4deg) scale(0.95)',
      zIndex: 30,
    },
    moments: {
      transform: 'translate3d(-26px, 26px, 0) rotate(-9deg) rotateX(-8deg) scale(0.84)',
      zIndex: 10,
    },
    empower: {
      transform: 'translate3d(-34px, 34px, 0) rotate(-11deg) scale(0.8)',
      zIndex: 10,
    },
  },
  empower: {
    spread: {
      transform: 'translate3d(134px, -76px, 0) rotate(8deg) scale(1)',
      zIndex: 20,
    },
    clarity: {
      transform: 'translate3d(18px, -2px, 0) rotate(7deg) scale(0.86)',
      zIndex: 20,
    },
    moments: {
      transform: 'translate3d(24px, -16px, 0) rotate(3deg) scale(0.88)',
      zIndex: 20,
    },
    empower: {
      transform: 'translate3d(0px, -4px, 0) rotate(2deg) scale(0.96)',
      zIndex: 30,
    },
  },
  moments: {
    spread: {
      transform: 'translate3d(10px, 112px, 0) rotate(3deg) scale(1)',
      zIndex: 10,
    },
    clarity: {
      transform: 'translate3d(-12px, 22px, 0) rotate(3deg) scale(0.84)',
      zIndex: 10,
    },
    moments: {
      transform: 'translate3d(0px, -6px, 0) rotate(-2deg) scale(0.98)',
      zIndex: 30,
    },
    empower: {
      transform: 'translate3d(16px, 20px, 0) rotate(-5deg) scale(0.86)',
      zIndex: 20,
    },
  },
}

function BeliefDeckCompact() {
  return (
    <div className="relative w-full py-4 sm:py-6 flex flex-col items-center">
      {/* Phone: neat overlapping vertical stack — zero clipping at 320px+ */}
      <div className="flex sm:hidden flex-col items-center -space-y-3 w-full">
        {/* Card 1 */}
        <div className="relative z-30 w-[210px] -rotate-[3deg]">
          <img
            src="https://framerusercontent.com/images/rhT0iPheLHJdGQAZ04lGqNb0I.png?scale-down-to=512&width=1088&height=851"
            alt="tirelessly pursue clarity."
            className="w-full h-auto object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.3)]"
            loading="lazy"
          />
          <p className="pointer-events-none absolute top-[31%] left-[14%] right-[10%] font-hand text-[24px] leading-[0.88] text-[#1d1210]">
            tirelessly
            <br />
            pursue
            <br />
            clarity.
          </p>
        </div>

        {/* Card 3 */}
        <div className="relative z-20 w-[224px] rotate-[3.5deg] translate-x-2">
          <img
            src="https://framerusercontent.com/images/0aKOwaR29QHg04I7MHlsi9j1g4.png?scale-down-to=1024&width=1272&height=793"
            alt="Software should empower."
            className="w-full h-auto object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.28)]"
            loading="lazy"
          />
          <p className="pointer-events-none absolute top-[18%] left-[10%] right-[10%] font-geist-mono text-[19px] leading-[1.06] tracking-[-0.02em] text-[#1d1210]">
            Software
            <br />
            should
            <br />
            empower.
          </p>
        </div>

        {/* Card 2 */}
        <div className="relative z-10 w-[210px] -rotate-[1.5deg] -translate-x-2">
          <img
            src="https://framerusercontent.com/images/m0nSd9OmKrRp1nvRHVH89tLs0mg.png?scale-down-to=512&width=993&height=846"
            alt="Design for moments"
            className="w-full h-auto object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.28)]"
            loading="lazy"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 28 52"
            fill="none"
            className="pointer-events-none absolute -top-[8px] left-[16%] w-[18px] h-auto -rotate-[12deg] drop-shadow-sm"
          >
            <path
              d="M 10 32 L 10 12 C 10 6.5, 19 6.5, 19 12 L 19 36 C 19 43, 7 43, 7 36 L 7 15"
              stroke="#5c5652"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="pointer-events-none absolute top-[34%] left-[12%] right-[16%] font-serif-italic-extra italic font-semibold text-[21px] leading-[1.05] text-[#1d1210]">
            Design for
            <br />
            moments
          </p>
        </div>
      </div>

      {/* Tablet (sm to md): balanced triangle cluster that fits inside the page */}
      <div className="hidden sm:flex flex-col items-center w-full max-w-[520px]">
        <div className="flex items-center justify-center w-full -space-x-6 md:-space-x-4">
          <div className="relative z-30 w-[225px] md:w-[250px] -rotate-[4deg]">
            <img
              src="https://framerusercontent.com/images/rhT0iPheLHJdGQAZ04lGqNb0I.png?scale-down-to=512&width=1088&height=851"
              alt="tirelessly pursue clarity."
              className="w-full h-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.34)]"
              loading="lazy"
            />
            <p className="pointer-events-none absolute top-[32%] left-[14%] right-[10%] font-hand text-[27px] md:text-[30px] leading-[0.88] text-[#1d1210]">
              tirelessly
              <br />
              pursue
              <br />
              clarity.
            </p>
          </div>

          <div className="relative z-20 w-[238px] md:w-[270px] rotate-[6deg] translate-y-2">
            <img
              src="https://framerusercontent.com/images/0aKOwaR29QHg04I7MHlsi9j1g4.png?scale-down-to=1024&width=1272&height=793"
              alt="Software should empower."
              className="w-full h-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.34)]"
              loading="lazy"
            />
            <p className="pointer-events-none absolute top-[18%] left-[10%] right-[10%] font-geist-mono text-[20px] md:text-[23px] leading-[1.06] tracking-[-0.02em] text-[#1d1210]">
              Software
              <br />
              should
              <br />
              empower.
            </p>
          </div>
        </div>

        <div className="relative z-10 w-[225px] md:w-[252px] rotate-[2deg] -mt-8">
          <img
            src="https://framerusercontent.com/images/m0nSd9OmKrRp1nvRHVH89tLs0mg.png?scale-down-to=512&width=993&height=846"
            alt="Design for moments"
            className="w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.3)]"
            loading="lazy"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 28 52"
            fill="none"
            className="pointer-events-none absolute -top-[10px] left-[16%] w-[21px] h-auto -rotate-[12deg] drop-shadow-sm"
          >
            <path
              d="M 10 32 L 10 12 C 10 6.5, 19 6.5, 19 12 L 19 36 C 19 43, 7 43, 7 36 L 7 15"
              stroke="#5c5652"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="pointer-events-none absolute top-[34%] left-[12%] right-[16%] font-serif-italic-extra italic font-semibold text-[23px] md:text-[26px] leading-[1.05] text-[#1d1210]">
            Design for
            <br />
            moments
          </p>
        </div>
      </div>
    </div>
  )
}

function BeliefDeckCards({ phase }) {
  const c = CARD_TRANSFORMS.clarity[phase]
  const e = CARD_TRANSFORMS.empower[phase]
  const m = CARD_TRANSFORMS.moments[phase]

  return (
    <div
      className="relative w-full max-w-[680px] h-[465px] flex items-center justify-center pointer-events-none"
      style={{ perspective: '1400px' }}
    >
      {/* Card 2: Tan kraft paper with paperclip — "Design for moments" */}
      <div
        className="pointer-events-auto absolute w-[240px] sm:w-[285px] md:w-[308px] cursor-pointer hover:!scale-[1.04]"
        style={{
          transform: m.transform,
          zIndex: m.zIndex,
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src="https://framerusercontent.com/images/m0nSd9OmKrRp1nvRHVH89tLs0mg.png?scale-down-to=512&width=993&height=846"
          alt="Design for moments"
          className="w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.3)]"
          loading="lazy"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 28 52"
          fill="none"
          className="pointer-events-none absolute -top-[10px] left-[16%] w-[22px] sm:w-[25px] h-auto -rotate-[12deg] drop-shadow-sm"
        >
          <path
            d="M 10 32 L 10 12 C 10 6.5, 19 6.5, 19 12 L 19 36 C 19 43, 7 43, 7 36 L 7 15"
            stroke="#5c5652"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="pointer-events-none absolute top-[34%] left-[12%] right-[16%] font-serif-italic-extra italic font-semibold text-[24px] sm:text-[30px] md:text-[33px] leading-[1.05] text-[#1d1210]">
          Design for
          <br />
          moments
        </p>
      </div>

      {/* Card 3: Grey grid torn-bottom paper — "Software should empower." */}
      <div
        className="pointer-events-auto absolute w-[250px] sm:w-[305px] md:w-[342px] cursor-pointer hover:!scale-[1.04]"
        style={{
          transform: e.transform,
          zIndex: e.zIndex,
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src="https://framerusercontent.com/images/0aKOwaR29QHg04I7MHlsi9j1g4.png?scale-down-to=1024&width=1272&height=793"
          alt="Software should empower."
          className="w-full h-auto object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.34)]"
          loading="lazy"
        />
        <p className="pointer-events-none absolute top-[18%] left-[10%] right-[10%] font-geist-mono text-[22px] sm:text-[26px] md:text-[30px] leading-[1.06] tracking-[-0.02em] text-[#1d1210]">
          Software
          <br />
          should
          <br />
          empower.
        </p>
      </div>

      {/* Card 1: Lined notebook paper — "tirelessly pursue clarity." */}
      <div
        className="pointer-events-auto absolute w-[240px] sm:w-[280px] md:w-[306px] cursor-pointer hover:!scale-[1.04]"
        style={{
          transform: c.transform,
          zIndex: c.zIndex,
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src="https://framerusercontent.com/images/rhT0iPheLHJdGQAZ04lGqNb0I.png?scale-down-to=512&width=1088&height=851"
          alt="tirelessly pursue clarity."
          className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.38)]"
          loading="lazy"
        />
        <p className="pointer-events-none absolute top-[32%] left-[14%] right-[10%] font-hand text-[28px] sm:text-[34px] md:text-[37px] leading-[0.88] text-[#1d1210]">
          tirelessly
          <br />
          pursue
          <br />
          clarity.
        </p>
      </div>
    </div>
  )
}

export function HomePage({ navigate }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [checked, setChecked] = useState({
    impactful: false,
    meaningful: false,
    diverse: false,
  })
  const [beliefPhase, setBeliefPhase] = useState('spread')

  const bottomPageRef = useRef(null)
  const fishRef = useRef(null)
  const tallFlowerRef = useRef(null)
  const flowerRef = useRef(null)
  const slice52Ref = useRef(null)
  const blockClarityRef = useRef(null)
  const blockMomentsRef = useRef(null)
  const blockEmpowerRef = useRef(null)
  const polaroidAnchorRef = useRef(null)
  const polaroidCardRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length)
    }, 2400)
    return () => clearInterval(timer)
  }, [])

  // Reference 60fps scroll choreography matching jackiezhang.co.za
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let ticking = false

    const update = () => {
      ticking = false
      const sy = window.scrollY
      const vh = window.innerHeight

      // 1. Bottom sketchbook page 3D unfold (rotateX(28deg -> 0deg -> -10deg))
      if (bottomPageRef.current && !prefersReduced) {
        let angle = 2.5
        if (sy <= 740) {
          const t = Math.max(0, Math.min(1, sy / 740))
          angle = 26 * (1 - t)
        } else {
          const t = Math.max(0, Math.min(1, (sy - 740) / 680))
          angle = -10 * t
        }
        bottomPageRef.current.style.transform = `perspective(3310px) rotateX(${angle.toFixed(2)}deg)`
      }

      // 2. Lower desk doodles parallax (±0.1x scroll speed)
      if (!prefersReduced) {
        if (fishRef.current) {
          fishRef.current.style.transform = `translate3d(0, ${(-sy * 0.1).toFixed(1)}px, 0)`
        }
        if (tallFlowerRef.current) {
          tallFlowerRef.current.style.transform = `translate3d(0, ${(-sy * 0.1).toFixed(1)}px, 0)`
        }
        if (flowerRef.current) {
          flowerRef.current.style.transform = `translate3d(0, ${(-sy * 0.08).toFixed(1)}px, 0)`
        }
        if (slice52Ref.current) {
          slice52Ref.current.style.transform = `translate3d(0, ${(sy * 0.055).toFixed(1)}px, 0) rotate(14deg)`
        }
      }

      // 3. Polaroid slide-down out from behind cutting mat
      if (polaroidAnchorRef.current && polaroidCardRef.current) {
        const rect = polaroidAnchorRef.current.getBoundingClientRect()
        const isCompact = window.innerWidth < 1024
        const start = vh * 1.1
        const end = vh * (isCompact ? 0.35 : 0.25)
        const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end)))
        const startY = isCompact ? -96 : -158
        const endY = 12
        const yPx = prefersReduced ? endY : startY + p * (endY - startY)
        const rot = prefersReduced ? 1 : -2 + p * 3
        polaroidCardRef.current.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`
      }

      // 4. Discrete belief card deck phase (spread -> clarity -> moments -> empower)
      const mid = vh * 0.48
      let nextPhase = 'spread'
      if (blockEmpowerRef.current && blockEmpowerRef.current.getBoundingClientRect().top <= mid) {
        nextPhase = 'empower'
      } else if (blockMomentsRef.current && blockMomentsRef.current.getBoundingClientRect().top <= mid) {
        nextPhase = 'moments'
      } else if (blockClarityRef.current && blockClarityRef.current.getBoundingClientRect().top <= vh * 0.72) {
        nextPhase = 'clarity'
      }
      setBeliefPhase((prev) => (prev === nextPhase ? prev : nextPhase))
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const toggleCheck = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const allChecked = checked.impactful && checked.meaningful && checked.diverse

  return (
    <main className="relative w-full px-3 sm:px-[48px] md:px-[56px] lg:px-[64px]">
      {/* =========================================================
          SECTION 1: OPEN SKETCHBOOK HERO
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1312px] flex justify-center pt-[4px] pb-[36px] sm:pb-[48px]">
        {/* Floating Desk Stickers — balanced 3 left / 3 right strictly in dark espresso margins */}
        <img
          src="/assets/deco_juicebox.png"
          alt="Juice box doodle"
          className="desk-sticker book-sticker-in hidden xl:block absolute left-[18px] top-[72px] w-[96px] h-auto z-20 pointer-events-auto"
          style={{ animationDelay: '0.95s' }}
          draggable={false}
        />
        <img
          ref={fishRef}
          src="https://framerusercontent.com/images/CMfmtNsS4WRTLeJcQt1lujXYM.png?width=438&height=247"
          alt="Fish doodle"
          className="desk-sticker hidden xl:block absolute left-[8px] top-[535px] w-[134px] h-auto z-20 pointer-events-auto will-change-transform"
          loading="lazy"
          draggable={false}
        />
        <img
          ref={tallFlowerRef}
          src="https://framerusercontent.com/images/0pNvbqriNrL1D2jxTeMwqGMPVo.png?width=308&height=629"
          alt="Tall flower doodle"
          className="desk-sticker hidden xl:block absolute left-[24px] top-[995px] w-[90px] h-auto z-20 pointer-events-auto will-change-transform"
          loading="lazy"
          draggable={false}
        />

        <img
          src="/assets/deco_noodle.png"
          alt="Ramen bowl doodle"
          className="desk-sticker book-sticker-in hidden xl:block absolute right-[10px] top-[82px] w-[122px] h-auto z-20 pointer-events-auto"
          style={{ animationDelay: '1.05s' }}
          draggable={false}
        />
        <img
          src="/assets/deco_godzilla.png"
          alt="Dinosaur doodle"
          className="desk-sticker book-sticker-in hidden xl:block absolute right-[10px] top-[535px] w-[128px] h-auto z-20 pointer-events-auto"
          style={{ animationDelay: '1.15s' }}
          draggable={false}
        />
        <img
          ref={flowerRef}
          src="https://framerusercontent.com/images/cqrOEukUtJ5q6innagqIo1y7ig.png?width=349&height=415"
          alt="Flower doodle"
          className="desk-sticker hidden xl:block absolute right-[14px] top-[1010px] w-[118px] h-auto z-20 pointer-events-auto will-change-transform"
          loading="lazy"
          draggable={false}
        />

        {/* Open Sketchbook (with 3D vertical opening animation) */}
        <div className="sketchbook-stage relative w-full max-w-[928px]">
          <div className="relative z-[2]" style={{ transformStyle: 'preserve-3d' }}>
            {/* TOP FLAP (hinges vertically upward from the horizontal spine crease) */}
            <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
              <div className="sketchbook-top-hinge z-20">
              {/* INNER FACE: Top cream grid hero page */}
              <div className="sketchbook-top-front sketchbook-rim-top">
                <div className="sketchbook-cover px-[12px] sm:px-[22px] lg:px-[28px] pt-[14px] sm:pt-[20px] lg:pt-[23px] pb-[2px]">
                  <div className="sketchbook-page-top min-h-[400px] sm:min-h-[480px] lg:min-h-[582px]">
                    {/* Graph paper grid fading down */}
                    <div aria-hidden="true" className="paper-grid pointer-events-none absolute inset-x-0 top-0 h-[68%]" />
                    {/* Subtle shading gradient */}
                    <div aria-hidden="true" className="paper-gradient pointer-events-none absolute inset-0" />

                    {/* Hero Inner Grid */}
                    <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between h-full min-h-[400px] sm:min-h-[480px] lg:min-h-[582px]">
                      {/* Left Text Column */}
                      <div className="flex flex-col items-start px-[18px] sm:px-[40px] lg:pl-[74px] lg:pr-0 pt-[34px] sm:pt-[56px] lg:pt-[96px] lg:pb-[160px] z-20 w-full lg:w-auto">
                        <DrishtiSignatureSvg className="w-[126px] sm:w-[148px] lg:w-[154px] h-auto -ml-1 mb-[4px]" color="#7d2238" />

                        <p className="font-averia text-[16px] sm:text-[20px] lg:text-[22px] leading-[1.15] text-[#7d2238] mb-[6px]">
                          {PROFILE.role}
                        </p>

                        <h1 className="font-serif-tall font-semibold text-[32px] sm:text-[42px] lg:text-[45px] leading-[1.14] text-[#7d2238] tracking-normal">
                          <span className="block">Software should</span>
                          <span className="inline-flex items-baseline flex-wrap gap-x-[8px] sm:gap-x-[10px]">
                            <span>feel</span>
                            <button
                              type="button"
                              onClick={() => setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length)}
                              className="cursor-pointer font-hand font-normal text-[38px] sm:text-[48px] lg:text-[51px] leading-[1.08] text-[#7d2238] hover:opacity-85 transition-opacity text-left"
                              title="Click to cycle word"
                            >
                              <span key={ROTATING_WORDS[wordIndex]} className="word-pop">
                                {ROTATING_WORDS[wordIndex]}
                              </span>
                            </button>
                          </span>
                        </h1>

                        <h3 className="font-averia font-light text-[15px] sm:text-[18px] lg:text-[20px] leading-[1.1] tracking-[-0.03em] text-[#7d2238] mt-[10px] sm:mt-[14px]">
                          {PROFILE.location}
                        </h3>
                      </div>

                      {/* Right Hero Line-Art Illustration */}
                      <div className="relative self-end w-full lg:w-[58%] flex justify-end pr-[2px] lg:pr-[0px] mt-[8px] lg:mt-0 lg:-ml-[56px] z-10 pointer-events-none select-none">
                        <img
                          src="/assets/hero_illus.png"
                          alt="Smiling designer holding a blank tablet inside an UNTITLED browser window with birds and a goat"
                          className="burgundy-tint w-[88%] max-w-[330px] sm:max-w-[410px] lg:max-w-none lg:w-[532px] h-auto object-contain"
                          draggable={false}
                        />
                      </div>
                    </div>

                    {/* Bottom-left protea flower doodle crossing the bottom crease */}
                    <img
                      src="/assets/deco_flower.png"
                      alt="Burgundy sketched flower"
                      className="burgundy-tint pointer-events-none select-none absolute left-[4px] sm:left-[14px] lg:left-[18px] bottom-[-28px] sm:bottom-[-36px] lg:bottom-[-42px] w-[88px] sm:w-[132px] lg:w-[172px] h-auto object-contain z-20"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>

              {/* OUTER FACE: Closed terracotta leather hardcover visible while opening */}
              <div aria-hidden="true" className="sketchbook-top-back">
                <div className="sketchbook-hardcover-outer">
                  <DrishtiSignatureSvg className="relative z-10 w-[150px] sm:w-[210px] lg:w-[238px] h-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]" color="#f4dfe1" />
                  <p className="relative z-10 font-serif-extra font-semibold text-[23px] sm:text-[30px] lg:text-[34px] tracking-wide text-[#f4dfe1] leading-none">
                    Drishti Sharma
                  </p>
                  <p className="relative z-10 font-averia text-[13px] sm:text-[16px] lg:text-[18px] tracking-[0.06em] uppercase text-[#f4dfe1]/85">
                    Sketchbook • Vol. 01
                  </p>
                  <div className="relative z-10 w-[44px] h-[2px] bg-[#f4dfe1]/45 rounded-full my-1" />
                  <p className="relative z-10 font-hand text-[17px] sm:text-[20px] text-[#f4dfe1]/90">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
              </div>

              {/* Flipping cream sketchbook pages riffled right behind the opening cover */}
              <div aria-hidden="true" className="sketchbook-flip-pages">
                {FLIP_PAGES.map((page) => (
                  <div
                    key={page.num}
                    className="sketchbook-flip-page"
                    style={{
                      backgroundColor: page.bg,
                      animationDelay: page.delay,
                      zIndex: page.zIndex,
                    }}
                  >
                    <div className="paper-grid pointer-events-none absolute inset-x-0 top-0 h-[78%]" />
                    <div className="relative z-10 flex h-full flex-col justify-between p-[20px] sm:p-[38px] lg:p-[48px] text-[#7d2238]/65">
                      <div className="flex items-start justify-between">
                        <span className="font-geist-mono text-[11px] sm:text-[13px] tracking-[0.2em] uppercase">
                          p. {page.num}
                        </span>
                        <span className="font-hand text-[17px] sm:text-[20px]">{page.label}</span>
                      </div>

                      <div className="flex flex-col gap-3 max-w-[340px] opacity-60">
                        <div className="h-[3px] w-[72%] rounded-full bg-[#7d2238]/25" />
                        <div className="h-[3px] w-[90%] rounded-full bg-[#7d2238]/20" />
                        <div className="h-[3px] w-[54%] rounded-full bg-[#7d2238]/25" />
                      </div>

                      <div className="flex items-end justify-between">
                        <span className="font-hand text-[20px] sm:text-[24px] text-[#7d2238]/55">{page.note}</span>
                        <span className="font-serif-tall text-[30px] sm:text-[38px] text-[#7d2238]/20 leading-none">
                          {page.num}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spine Crease Shadow + anchored bookmark ribbons */}
            <div
              aria-hidden="true"
              className="relative h-[8px] bg-gradient-to-b from-[#4a1320] via-[#22080d] to-[#621a2b] z-10"
            >
              <div
                className="book-ribbon-in hidden sm:block absolute left-[-18px] lg:left-[-22px] top-[-4px] w-[30px] lg:w-[42px] h-[12px] lg:h-[16px] bg-[#7d2238] -rotate-[22deg] origin-right rounded-[2px] shadow-md z-0"
              />
              <div
                className="book-ribbon-in hidden sm:block absolute right-[-18px] lg:right-[-22px] top-[-4px] w-[30px] lg:w-[42px] h-[12px] lg:h-[16px] bg-[#7d2238] rotate-[22deg] origin-left rounded-[2px] shadow-md z-0"
              />
            </div>

            {/* Bottom Page (Anchored beneath spine; 3D unfolds on scroll) */}
            <div ref={bottomPageRef} className="sketchbook-rim-bottom relative z-[1] origin-top will-change-transform">
              <div className="sketchbook-bottom-cover px-[12px] sm:px-[22px] lg:px-[28px] pt-[1px] pb-[14px] sm:pb-[22px] lg:pb-[28px]">
                <div className="sketchbook-page-bottom min-h-[420px] sm:min-h-[540px] lg:min-h-[605px] flex flex-col justify-between px-[18px] sm:px-[38px] lg:px-[62px] pt-[36px] sm:pt-[48px] lg:pt-[62px] pb-[24px] sm:pb-[32px]">
                  {/* Dynamic cover shadow sweeping away as lid opens */}
                  <div aria-hidden="true" className="sketchbook-bottom-shadow-veil" />

                  {/* Subtle bottom gradient matching reference paper depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(23,15,6,0.12) 0%, rgba(23,15,6,0) 14%, rgba(23,15,6,0) 90%, rgba(23,15,6,0.08) 100%)',
                    }}
                  />

                  {/* Mirror flower crossing top crease */}
                  <img
                    src="/assets/deco_flower.png"
                    alt=""
                    aria-hidden="true"
                    className="burgundy-tint pointer-events-none select-none absolute left-[4px] sm:left-[14px] lg:left-[18px] top-[-64px] sm:top-[-92px] lg:top-[-118px] w-[88px] sm:w-[132px] lg:w-[172px] h-auto object-contain opacity-90 z-10"
                    style={{ transform: 'scaleY(-1)' }}
                    draggable={false}
                  />

                  {/* Bottom-left mossy log doodle */}
                  <img
                    src="https://framerusercontent.com/images/BUQeUkXwalGo0ETntC1tuR9TM.png?width=552&height=242"
                    alt=""
                    aria-hidden="true"
                    className="burgundy-tint pointer-events-none select-none hidden sm:block absolute left-[14px] lg:left-[18px] bottom-[8px] w-[124px] md:w-[152px] lg:w-[178px] h-auto object-contain opacity-95 z-10"
                    loading="lazy"
                  />

                  {/* Bottom-right wildflowers doodle */}
                  <img
                    src="https://framerusercontent.com/images/rRKteDbgGPSRnYv0ydZFYq7DfI.png?width=430&height=462"
                    alt=""
                    aria-hidden="true"
                    className="burgundy-tint pointer-events-none select-none hidden sm:block absolute right-[12px] lg:right-[16px] bottom-[8px] w-[104px] md:w-[126px] lg:w-[149px] h-auto object-contain opacity-95 z-10"
                    loading="lazy"
                  />

                  {/* Heading pinned top-left matching jackiezhang.co.za */}
                  <h2 className="relative z-20 font-serif-tall font-semibold text-[20px] sm:text-[23px] lg:text-[24px] leading-[1.2] text-[#7d2238] text-left mb-3 lg:mb-0">
                    3 things I strongly believe in
                  </h2>

                  {/* Phone & tablet responsive belief cards inside bottom page */}
                  <div className="lg:hidden relative z-20 mx-auto my-auto w-full flex justify-center">
                    <BeliefDeckCompact />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SHARED STICKY 3-CARD BELIEF DECK (Desktop only)
          Starts gathered inside the bottom sketchbook page, then pins
          in the center of the viewport & shuffles clarity -> moments -> empower
          while the scattered showcase scrolls past on both sides!
      ========================================================= */}
      <div className="relative mx-auto w-full max-w-[1320px]">
        <div
          aria-hidden="false"
          className="hidden lg:flex pointer-events-none absolute inset-x-0 -top-[568px] bottom-0 justify-center z-30"
        >
          <div className="sticky top-[19vh] h-[470px] w-full flex items-center justify-center">
            <BeliefDeckCards phase={beliefPhase} />
          </div>
        </div>

        {/* =========================================================
            SECTION 2 & 3: SCATTERED PROJECT SHOWCASE (flanking sticky deck)
        ========================================================= */}
        <section className="relative pt-[40px] sm:pt-[56px] lg:pt-[64px] pb-[64px] sm:pb-[96px] lg:pb-[120px] space-y-[76px] sm:space-y-[110px] lg:space-y-[180px]">
          {BELIEF_BLOCKS.map((block) => {
            const blockRef =
              block.id === 'clarity'
                ? blockClarityRef
                : block.id === 'moments'
                  ? blockMomentsRef
                  : blockEmpowerRef

            return (
              <div
                key={block.id}
                ref={blockRef}
                className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_320px_1fr] gap-y-[32px] md:gap-x-[28px] lg:gap-x-[24px] items-start"
              >
                {/* Left Showcase Column */}
                <div className="flex flex-col gap-6 order-2 lg:order-1">
                  {block.leftItems.map((item, idx) => (
                    <RenderBlockItem
                      key={`${block.id}-l-${idx}`}
                      item={item}
                      slice52Ref={slice52Ref}
                    />
                  ))}
                </div>

                {/* Mobile & tablet inline belief label; desktop uses the shared sticky deck */}
                <div className="order-1 md:col-span-2 lg:col-span-1 lg:order-2 flex justify-center lg:invisible lg:h-1 py-2 sm:py-4">
                  <div
                    className="lg:hidden relative w-[228px] sm:w-[264px] flex items-center justify-center"
                    style={{ transform: block.noteTransform }}
                  >
                    <img
                      src={block.noteImg}
                      alt={block.noteText}
                      className="w-full h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.46)]"
                      loading="lazy"
                    />
                    <p
                      className={`absolute inset-x-[24px] sm:inset-x-[28px] text-center pointer-events-none select-none ${block.noteTextClass}`}
                    >
                      {block.noteText}
                    </p>
                  </div>
                </div>

                {/* Right Showcase Column */}
                <div className="flex flex-col gap-6 order-3">
                  {block.rightItems.map((item, idx) => (
                    <RenderBlockItem
                      key={`${block.id}-r-${idx}`}
                      item={item}
                      slice52Ref={slice52Ref}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </section>
      </div>

      {/* =========================================================
          SECTION 4: DARK CUTTING MAT + TUCKED POLAROID SLOT
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1396px] pt-[36px] sm:pt-[52px] lg:pt-[60px] pb-[96px] sm:pb-[128px] lg:pb-[150px]">
        {/* Header Doodles strictly in dark espresso area above Cutting Mat */}
        <div className="flex items-end justify-center gap-4 sm:gap-6 mb-[16px] sm:mb-[18px] relative z-20 pointer-events-none">
          <img
            src="https://framerusercontent.com/images/Bg0nbySqeUlxqYI6KKDaJ8mbJo.png?width=734&height=355"
            alt="Little doodle left"
            className="w-[82px] sm:w-[112px] lg:w-[118px] h-auto object-contain"
            loading="lazy"
          />
          <img
            src="https://framerusercontent.com/images/DJ6zTo2EiDMZipwzcmZgjH2tNhU.png?width=960&height=525"
            alt="Little doodle right"
            className="w-[144px] sm:w-[196px] lg:w-[220px] h-auto object-contain"
            loading="lazy"
          />
        </div>

        {/* Underlying subtle terracotta layer peeking at bottom edge */}
        <div className="relative z-10 mx-auto">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-[18px] -bottom-[10px] h-[64px] rounded-b-[38px] bg-[#7d2238] opacity-90 z-0 rotate-[0.6deg] lg:rotate-[1deg]"
          />

          {/* Main Cutting Mat */}
          <div
            className="cutting-mat-grid relative z-10 w-full min-h-0 md:min-h-[680px] lg:min-h-[820px] rounded-[24px] sm:rounded-[32px] lg:rounded-[37px] border-[#f4dfe1] border-t-[3px] border-x-[2px] border-b-[2px] p-[16px] sm:p-[26px] lg:p-[36px] shadow-[0_3px_2px_1px_rgba(0,0,0,0.41),0_26px_54px_rgba(0,0,0,0.55)] rotate-0 sm:rotate-[0.6deg] lg:rotate-[1deg]"
          >
            {/* Crosshair registration ticks along top */}
            <div
              aria-hidden="true"
              className="hidden md:flex justify-between px-[58px] pb-[12px] text-[#f4dfe1]/35 font-geist-mono text-[11px] select-none"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i}>+</span>
              ))}
            </div>

            <div className="flex gap-[14px] sm:gap-[22px] lg:gap-[28px]">
              {/* Left Vertical Ruler (1..18, intentionally skipping 10) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col items-center justify-between gap-[16px] lg:gap-[24px] py-[4px] pr-[4px] lg:pr-[6px] text-[#f4dfe1] font-geist-mono text-[12px] lg:text-[13px] leading-[1.2] select-none shrink-0"
              >
                {RULER_NUMBERS.map((num) => (
                  <span key={num}>{num}</span>
                ))}
              </div>

              {/* 3x3 Project Collage — Drishti's featured GitHub repos & live demos */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[18px] lg:gap-x-[24px] gap-y-[18px] sm:gap-y-[24px] lg:gap-y-[26px] items-stretch pt-[12px] sm:pt-[22px] lg:pt-[28px] pb-[14px] sm:pb-[20px]">
                {CUTTING_MAT_PROJECTS.map(({ repo, rotate, surface }) => {
                  const isTerracotta = surface === 'terracotta'
                  const targetHref = repo.liveUrl || repo.url

                  return (
                    <a
                      key={repo.name}
                      href={targetHref}
                      target="_blank"
                      rel="noreferrer"
                      className={`showcase-card tilt-card flex flex-col justify-between rounded-[14px] p-[16px] sm:p-[18px] min-h-[172px] sm:min-h-[196px] shadow-[0_14px_26px_rgba(0,0,0,0.5)] border cursor-pointer ${
                        isTerracotta
                          ? 'bg-[#7d2238] text-[#fdf3f4] border-[#b85a6f]/40'
                          : 'bg-[#f4dfe1] text-[#1d1210] border-[#ffeff1]'
                      }`}
                      style={{
                        '--card-rot': `${rotate}deg`,
                        '--hover-transform': 'rotate(0deg) scale(1.04)',
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className={`font-pixel text-[10px] tracking-[0.1em] px-[7px] py-[2px] rounded-[4px] border ${
                              isTerracotta
                                ? 'border-[#fdf3f4]/70 text-[#fdf3f4]'
                                : 'border-[#7d2238]/75 text-[#7d2238]'
                            }`}
                          >
                            {repo.language}
                          </span>
                          <span className="font-geist-mono text-[10px] opacity-75 shrink-0">
                            {repo.liveUrl ? 'LIVE ↗' : 'REPO ↗'}
                          </span>
                        </div>

                        <h3
                          className={`font-serif-extra font-semibold text-[20px] sm:text-[22px] leading-[1.12] break-words ${
                            isTerracotta ? 'text-[#fdf3f4]' : 'text-[#7d2238]'
                          }`}
                        >
                          {repo.name.replaceAll('-', ' ').replaceAll('_', ' ')}
                        </h3>

                        <p
                          className={`font-averia text-[13px] leading-[1.4] mt-2 line-clamp-3 ${
                            isTerracotta ? 'text-[#fdf3f4]/90' : 'text-[#1d1210]/80'
                          }`}
                        >
                          {repo.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2 border-t border-dashed border-current/25">
                        <span className="font-hand text-[14px] opacity-90">
                          Drishti Sharma • {repo.category}
                        </span>
                        <span className="font-geist-mono text-[10px] opacity-75">{repo.updated}</span>
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Bottom-right quote + link to all 23 repos */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-2 sm:gap-3 mt-[14px] sm:mt-[18px] px-[6px] sm:px-[12px] text-center sm:text-left">
              <button
                type="button"
                onClick={() => navigate('/work')}
                className="cursor-pointer font-hand text-[18px] sm:text-[19px] text-[#d47a8d] hover:text-[#f4dfe1] hover:underline underline-offset-4 transition-colors"
              >
                See all 23 GitHub projects →
              </button>
              <p className="font-hand text-[17px] sm:text-[19px] leading-[1.2] text-[#f4dfe1]">
                Everything you do, do it with care.
              </p>
            </div>
          </div>
        </div>

        {/* Tucked Polaroid Slot beneath Cutting Mat (slides out from behind the mat) */}
        <div
          ref={polaroidAnchorRef}
          className="relative z-[5] flex justify-center -mt-[18px] sm:-mt-[28px] lg:-mt-[74px]"
        >
          <div className="relative w-[208px] sm:w-[221px] h-[258px] sm:h-[273px] rounded-[11px] border-2 border-dashed border-[#7d2238] bg-[#1d1210]/40 overflow-visible flex items-start justify-center pt-[6px]">
            <a
              ref={polaroidCardRef}
              href="/about"
              onClick={(e) => {
                e.preventDefault()
                navigate('/about')
              }}
              className="group relative block w-[186px] sm:w-[198px] bg-[#fdf3f4] p-[10px] sm:p-[11px] pb-[16px] sm:pb-[18px] rounded-[6px] shadow-[0_18px_36px_rgba(0,0,0,0.55)] cursor-pointer transition-shadow hover:shadow-[0_24px_48px_rgba(0,0,0,0.7)] will-change-transform"
              style={{
                transform: 'translate3d(0, -96px, 0) rotate(-2deg)',
              }}
            >
              {/* Polaroid Monogram Card for Drishti Sharma */}
              <div className="relative w-full aspect-square bg-[#7d2238] overflow-hidden rounded-[2px] flex flex-col items-center justify-center p-3 text-[#f4dfe1]">
                <div aria-hidden="true" className="paper-grid pointer-events-none absolute inset-0 opacity-20" />
                <span className="relative z-10 font-serif-extra font-semibold text-[44px] sm:text-[48px] leading-none tracking-tight">
                  DS
                </span>
                <span className="relative z-10 font-serif-extra font-semibold text-[14px] sm:text-[15px] tracking-wide mt-1.5 text-center leading-tight">
                  Drishti Sharma
                </span>
                <span className="relative z-10 font-pixel text-[9px] tracking-[0.12em] uppercase mt-1.5 opacity-90">
                  B.Tech CSE &apos;26
                </span>
                <span className="relative z-10 font-geist-mono text-[9px] mt-1 opacity-80">
                  500+ LC • 90+ Mentored
                </span>
              </div>

              <div className="flex flex-col items-center pt-[10px]">
                <DrishtiSignatureSvg className="w-[106px] sm:w-[116px] h-auto" color="#7d2238" />
                <span className="font-hand text-[14px] sm:text-[15px] text-[#1d1210]/75 group-hover:text-[#7d2238] transition-colors mt-0.5 text-center">
                  Drishti Sharma • About me
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: "WHAT I LOOK FOR" INTERACTIVE CHECKLIST CARD
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1280px] pt-[32px] sm:pt-[48px] lg:pt-[56px] pb-[64px] sm:pb-[80px] lg:pb-[90px] flex flex-col items-center">
        {/* Balanced flanking doodles strictly in dark espresso margins */}
        <img
          src="https://framerusercontent.com/images/EYbfG6roNwIxhPystqzDKOK4.png?width=401&height=464"
          alt="Flower doodle"
          className="desk-sticker hidden xl:block absolute left-[16px] top-1/2 -translate-y-1/2 w-[150px] h-auto object-contain -rotate-[8deg] pointer-events-none"
          loading="lazy"
        />
        <img
          src="https://framerusercontent.com/images/zbVoYsGmG4nEEedbtgkv5193W6I.png?width=413&height=392"
          alt="Bird doodle"
          className="desk-sticker hidden xl:block absolute right-[16px] top-1/2 -translate-y-1/2 w-[150px] h-auto object-contain pointer-events-none"
          loading="lazy"
        />

        {/* Main Cream Card */}
        <div className="relative w-full max-w-[780px]">

          <div
            className={`relative z-10 w-full bg-[#f4dfe1] rounded-[20px] sm:rounded-[24px] p-[22px] sm:p-[36px] lg:p-[48px] shadow-[0_24px_48px_rgba(0,0,0,0.48)] border border-[#ffeff1] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              allChecked
                ? '-rotate-[1deg] sm:-rotate-[3deg] scale-[1.01] sm:scale-[1.02]'
                : 'rotate-0 sm:-rotate-[0.6deg]'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] lg:grid-cols-[1fr_311px] gap-[28px] lg:gap-[32px] items-center">
              {/* Left Column: Heading, Checkboxes, CTA */}
              <div className="flex flex-col items-start">
                <span className="font-pixel text-[11px] tracking-[0.14em] uppercase text-[#7d2238]/80 mb-1">
                  Drishti Sharma
                </span>
                <h2 className="font-serif-extra font-semibold text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.2] text-[#7d2238] mb-[18px] sm:mb-[22px]">
                  What I look for
                </h2>

                <div className="flex flex-col gap-[14px] sm:gap-[16px] mb-[26px] sm:mb-[30px] w-full">
                  {CHECKLIST_ITEMS.map((item) => {
                    const isChecked = checked[item.id]
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleCheck(item.id)}
                        className="group cursor-pointer flex items-center gap-[12px] text-left font-hand text-[20px] sm:text-[22px] leading-[1.2] text-[#7d2238] hover:opacity-85 transition-opacity"
                        aria-pressed={isChecked}
                      >
                        <span className="relative w-[22px] h-[22px] shrink-0 flex items-center justify-center">
                          <CheckboxOutlineSvg />
                          {isChecked && (
                            <CheckmarkSvg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[30px] h-[30px]" />
                          )}
                        </span>
                        <span className={isChecked ? 'underline decoration-[#7d2238]/45 underline-offset-4' : ''}>
                          {item.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* "let's chat!" hand-drawn button */}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="relative inline-flex items-center justify-center w-[151px] h-[51px] font-hand text-[21px] text-[#7d2238] hover:scale-105 hover:-rotate-1 active:scale-95 transition-transform"
                >
                  <HandDrawnButtonBorderSvg className="absolute inset-0 w-full h-full pointer-events-none" />
                  <span className="relative z-10">let&apos;s chat!</span>
                </a>
              </div>

              {/* Right Column: Layered Mouse-Explorer Sketch Frame */}
              <div className="relative w-full max-w-[230px] sm:max-w-[260px] lg:max-w-[311px] aspect-square mx-auto">
                {/* Bg layer (checkbox 2: Meaningful work) */}
                <img
                  src="https://framerusercontent.com/images/oTiZAIs1hqi7Ry0p78DYOWXefzE.png?scale-down-to=1024&width=1602&height=1586"
                  alt="Background sketch layer"
                  className="burgundy-tint-soft absolute inset-0 w-full h-full object-contain transition-all duration-500"
                  style={{
                    opacity: checked.meaningful ? 1 : 0,
                    transform: checked.meaningful ? 'scale(1)' : 'scale(0.95)',
                  }}
                />
                {/* Mg layer (checkbox 3: Diverse team) */}
                <img
                  src="https://framerusercontent.com/images/hqMcMJhPtNEU5lwCAR4SLOb6Kk.png?scale-down-to=1024&width=1602&height=1586"
                  alt="Midground sketch layer"
                  className="burgundy-tint-soft absolute inset-0 w-full h-full object-contain transition-all duration-500"
                  style={{
                    opacity: checked.diverse ? 1 : 0,
                    transform: checked.diverse ? 'scale(1)' : 'scale(0.95)',
                  }}
                />
                {/* Fg layer (checkbox 1: Impactful work) */}
                <img
                  src="https://framerusercontent.com/images/upRTLhrb9FYLUfioJJJLdT8ZfA8.png?scale-down-to=1024&width=1602&height=1586"
                  alt="Foreground mouse explorer layer"
                  className="burgundy-tint-soft absolute inset-0 w-full h-full object-contain transition-all duration-500"
                  style={{
                    opacity: checked.impactful ? 1 : 0,
                    transform: checked.impactful ? 'scale(1)' : 'scale(0.95)',
                  }}
                />
                {/* Frame outline (always visible) */}
                <img
                  src="https://framerusercontent.com/images/iSwyFpVCzzKTbmhtq2Gakc2k5Xk.png?scale-down-to=1024&width=1602&height=1586"
                  alt="Sketch box frame"
                  className="burgundy-tint-soft absolute inset-0 w-full h-full object-contain pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: RETRO COMPUTER, COUNTRY ROADS MARQUEE & FOOTER
      ========================================================= */}
      <MarqueeFooter showRetroComputer showSignature />
    </main>
  )
}
