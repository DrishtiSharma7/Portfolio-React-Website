import React, { useState } from 'react'
import { TicketTearLineSvg } from '../components/HandDrawnSvgs'
import { MarqueeFooter } from '../components/MarqueeFooter'
import { GITHUB_REPOS } from '../data/drishtiData'

const LAUNDRY_ICONS = [
  'https://framerusercontent.com/images/w8s7P5nmdg1ugki7c2YmcKGxU.png?width=199&height=199',
  'https://framerusercontent.com/images/PaINrHg1AjV7DmjSCFpfy7tDk8.png?width=199&height=199',
  'https://framerusercontent.com/images/86frlX41p58Vy0kQhrniKKNoQ.png?width=199&height=199',
  'https://framerusercontent.com/images/IBVHcp0Cij8N20DBPBqOsPxc.png?width=199&height=199',
  'https://framerusercontent.com/images/RyeLyODnC04hmZGWqOu2c4Kf1M.png?width=199&height=199',
]

const CATEGORIES = ['All', 'Full Stack', 'Data & AI', 'Frontend', 'Practice & Web']
const INITIAL_VISIBLE_REPOS = 6 // 3 rows x 2 columns

export function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedCategory, setExpandedCategory] = useState(null)

  const filteredRepos =
    selectedCategory === 'All'
      ? GITHUB_REPOS
      : GITHUB_REPOS.filter((r) => r.category === selectedCategory)

  const hasMore = filteredRepos.length > INITIAL_VISIBLE_REPOS
  const isExpanded = expandedCategory === selectedCategory
  const visibleRepos =
    hasMore && !isExpanded ? filteredRepos.slice(0, INITIAL_VISIBLE_REPOS) : filteredRepos
  const hiddenCount = filteredRepos.length - INITIAL_VISIBLE_REPOS

  return (
    <main className="relative w-full px-3 sm:px-[48px] md:px-[56px] lg:px-[72px] pb-[40px]">
      {/* Intro Stamp + Heading */}
      <section className="mx-auto w-full max-w-[960px] flex flex-col items-center text-center pt-[8px] sm:pt-[12px] pb-[108px] sm:pb-[132px] md:pb-[152px]">
        <img
          src="https://framerusercontent.com/images/csmYzdIDt1WdC22VsyzJx1QA.png?width=308&height=573"
          alt="Lucky cat stamp"
          className="desk-sticker burgundy-tint w-[68px] sm:w-[85px] h-auto object-contain mb-[18px] sm:mb-[22px]"
        />
        <h1 className="font-serif-extra font-semibold text-[28px] sm:text-[40px] md:text-[48px] leading-[1.15] text-[#f4dfe1] max-w-[600px]">
          Places I&apos;ve been, projects I&apos;ve shipped
        </h1>
        <p className="font-hand text-[18px] sm:text-[21px] text-[#d47a8d] mt-3">
          Internships + all {GITHUB_REPOS.length} public repositories from GitHub
        </p>
      </section>

      {/* =========================================================
          1. NIELIT DELHI — CLOTHING HANGTAG
      ========================================================= */}
      <section className="mx-auto w-full max-w-[1000px] mb-[88px] sm:mb-[124px] lg:mb-[170px] flex flex-col lg:flex-row items-center justify-center gap-[40px] sm:gap-[48px] lg:gap-[72px]">
        <a
          href="https://virtual-classroom-kbnc.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="group relative block w-full max-w-[296px] sm:max-w-[350px] cursor-pointer transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] tilt-card"
          style={{ '--card-rot': '-4deg', '--hover-transform': 'rotate(0deg) scale(1.03)' }}
        >
          <img
            src="https://framerusercontent.com/images/hRZhO7eXhzBNm1BR1adsCCBzNI.png?width=329&height=390"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-[88px] sm:-top-[108px] left-1/2 -translate-x-1/2 w-[112px] sm:w-[142px] h-auto object-contain z-20"
            loading="lazy"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#7d2238] rounded-[18px] translate-x-[8px] sm:translate-x-[14px] translate-y-[6px] sm:translate-y-[10px] rotate-[3deg] sm:rotate-[4deg] shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
          />

          <div className="relative z-10 bg-[#f4dfe1] text-[#1d1210] rounded-[18px] px-[20px] sm:px-[26px] pt-[46px] sm:pt-[52px] pb-[24px] sm:pb-[28px] shadow-[0_24px_44px_rgba(0,0,0,0.52)] border border-[#ffeff1]">
            <div className="absolute top-[16px] sm:top-[18px] left-1/2 -translate-x-1/2 w-[22px] sm:w-[24px] h-[22px] sm:h-[24px] rounded-full bg-[#1d1210] ring-4 ring-[#c9aeb2]" />

            <div className="text-center mb-[16px] sm:mb-[18px]">
              <h2 className="font-serif-bold text-[36px] sm:text-[42px] leading-none tracking-tight text-[#1d1210]">
                NIELIT
              </h2>
              <p className="font-geist-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#7d2238] mt-2">
                Drishti Sharma • Mar – Sep 2026
              </p>
              <p className="font-geist-mono text-[11px] sm:text-[12px] leading-[1.45] text-[#1d1210]/80 mt-[10px]">
                Full Stack Developer &amp; Python Intern — built AWS Virtual Classroom &amp; mentored 90+ students
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 my-[16px] sm:my-[20px] px-1">
              {LAUNDRY_ICONS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="w-[30px] h-[30px] sm:w-[36px] sm:h-[36px] object-contain opacity-90"
                  loading="lazy"
                />
              ))}
            </div>

            <div className="flex flex-col items-center pt-[10px] border-t border-dashed border-[#1d1210]/30">
              <img
                src="https://framerusercontent.com/images/OoxbBpFRuCJQagSlrygwUJ8EFDg.png?width=660&height=337"
                alt="NIELIT barcode"
                className="w-[136px] sm:w-[154px] h-auto object-contain"
                loading="lazy"
              />
              <span className="font-geist-mono text-[11px] sm:text-[12px] tracking-[0.14em] text-[#1d1210] mt-1">
                NIELIT2026IND
              </span>
            </div>
          </div>
        </a>

        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-[380px] gap-[20px] sm:gap-[24px] px-1">
          <p className="font-hand text-[21px] sm:text-[24px] leading-[1.25] text-[#f4dfe1]">
            Built for real students &amp; mentored 90+ learners under a Scientist D
          </p>

          <div className="font-hand text-[#d47a8d]">
            <h3 className="text-[19px] sm:text-[20px] underline underline-offset-4 mb-[10px]">Notable impact</h3>
            <ul className="space-y-[6px] text-[18px] sm:text-[21px] leading-[1.28] text-left">
              <li>• Virtual Classroom on AWS (80+ students)</li>
              <li>• 20+ concurrent live sessions</li>
              <li>• Lighthouse 58 → 89 &amp; SEO 64 → 98</li>
              <li>• 15+ reusable React/Next.js components</li>
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. AAKASH (AESL) — EVENT TICKET
      ========================================================= */}
      <section className="mx-auto w-full max-w-[1000px] mb-[84px] sm:mb-[124px] lg:mb-[170px] flex flex-col items-center gap-[32px] sm:gap-[44px]">
        <a
          href="https://www.linkedin.com/in/drishtisharma712005/"
          target="_blank"
          rel="noreferrer"
          className="tilt-card relative w-full max-w-[640px] lg:max-w-[820px] bg-[#150c0b] border-2 border-[#f4dfe1]/85 rounded-[14px] overflow-hidden shadow-[0_26px_54px_rgba(0,0,0,0.6)] flex flex-col lg:flex-row transition-transform duration-300"
          style={{ '--card-rot': '2deg', '--hover-transform': 'rotate(0deg) scale(1.02)' }}
        >
          <div className="relative lg:w-[270px] h-[210px] sm:h-[260px] lg:h-auto lg:min-h-[340px] bg-[#150c0b] overflow-hidden flex items-center justify-center shrink-0 p-[12px]">
            <img
              src="https://framerusercontent.com/images/aUqLxCtkYycaFGyEnasBtVgEFw.png?width=1083&height=1322"
              alt="Aakash AESL ticket artwork"
              className="burgundy-tint w-full h-full object-contain"
              loading="lazy"
            />
          </div>

          <div className="flex-1 p-[20px] sm:p-[28px] lg:p-[32px] flex flex-col justify-between gap-[18px] sm:gap-[20px] text-[#f4dfe1]">
            <div>
              <div className="flex items-center justify-between gap-3 mb-[12px] sm:mb-[14px]">
                <span className="font-pixel text-[12px] sm:text-[14px] tracking-widest bg-[#7d2238] text-[#f4dfe1] px-2.5 sm:px-3 py-1 rounded-[4px]">
                  +50% PERF
                </span>
                <span className="font-pixel text-[12px] sm:text-[14px] text-[#f4dfe1]/75">2025</span>
              </div>

              <h2 className="font-pixel text-[24px] sm:text-[30px] lg:text-[34px] leading-[1.1] tracking-wide text-[#f4dfe1]">
                AAKASH (AESL)
              </h2>
              <p className="font-hand text-[17px] sm:text-[19px] text-[#d47a8d] mt-1">
                Frontend Developer Intern • Gurugram • Aug – Sep 2025
              </p>

              <p className="font-geist-mono text-[12px] sm:text-[13px] leading-[1.55] text-[#f4dfe1]/85 mt-[14px] sm:mt-[18px]">
                Developed and optimized responsive React.js UI components and REST API integrations
                inside a fast-moving Agile/Scrum team — boosting frontend performance by 50% and
                cutting application load time by 40%!
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-[12px] sm:pt-[14px] border-t border-[#f4dfe1]/20 font-geist-mono text-[11px] sm:text-[12px] text-[#f4dfe1]/80">
              <span>Drishti Sharma • -40% Load Time</span>
              <span>LinkedIn ↗</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center bg-[#150c0b] w-[22px] shrink-0">
            <TicketTearLineSvg className="w-[21px] h-full" />
          </div>

          <div
            aria-hidden="true"
            className="lg:hidden w-full border-t-2 border-dashed border-[#f4dfe1]/55"
          />

          <div className="bg-[#f4dfe1] text-[#1d1210] lg:w-[118px] px-[16px] py-[14px] lg:p-[16px] flex flex-row lg:flex-col items-center justify-between gap-3 shrink-0">
            <span className="font-geist-mono text-[10px] sm:text-[11px] font-medium lg:[writing-mode:vertical-rl] lg:rotate-180 tracking-wider">
              React • Agile
            </span>
            <img
              src="https://framerusercontent.com/images/EvaXHHQxVet2ME8otqNsdFXqKes.png?width=378&height=139"
              alt="Ticket stub barcode"
              className="w-[92px] sm:w-[116px] lg:w-[130px] h-auto object-contain lg:-rotate-90"
              loading="lazy"
            />
            <span className="font-pixel text-[11px] tracking-widest">AESL</span>
          </div>
        </a>

        <div className="w-full max-w-[780px] grid grid-cols-1 sm:grid-cols-2 gap-[24px] sm:gap-[28px] px-2">
          <div className="font-hand text-[#d47a8d]">
            <h3 className="text-[19px] sm:text-[20px] underline underline-offset-4 mb-[10px]">Highlights</h3>
            <ul className="space-y-[4px] text-[18px] sm:text-[21px] leading-[1.28]">
              <li>• Frontend performance +50%</li>
              <li>• App load time reduced by 40%</li>
              <li>• REST API data optimization</li>
              <li>• Git collaborative workflows</li>
            </ul>
          </div>

          <p className="font-hand text-[20px] sm:text-[23px] leading-[1.3] text-[#f4dfe1]">
            Shipped responsive React.js UIs inside a fast-moving Agile/Scrum team
          </p>
        </div>
      </section>

      {/* Texture strip separator */}
      <div
        aria-hidden="true"
        className="mx-auto w-full max-w-[529px] h-[96px] mb-[26px] opacity-35"
        style={{
          backgroundImage:
            'url("https://framerusercontent.com/images/wGAHOWhVswEtWkOKTJN6s2CW0.svg?width=96&height=96")',
          backgroundSize: '17.5px auto',
          backgroundRepeat: 'repeat',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 75%)',
        }}
      />

      {/* =========================================================
          5. ALL 23 GITHUB REPOSITORIES — SPIRAL-BOUND NOTEBOOK
      ========================================================= */}
      <section className="relative mx-auto w-full max-w-[1260px] pt-[12px] pb-[64px] sm:pb-[90px] flex flex-col items-center">
        <h2 className="font-serif-extra font-semibold text-[32px] sm:text-[44px] md:text-[52px] leading-[1.1] text-[#f4dfe1] text-center mb-[10px] sm:mb-[14px]">
          Every GitHub Project
        </h2>
        <p className="font-hand text-[18px] sm:text-[21px] text-[#d47a8d] text-center mb-[22px] sm:mb-[26px]">
          All {GITHUB_REPOS.length} public repos from @DrishtiSharma7
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-[8px] sm:gap-[10px] mb-[32px] sm:mb-[40px]">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? GITHUB_REPOS.length
                : GITHUB_REPOS.filter((r) => r.category === cat).length
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer font-hand text-[15px] sm:text-[18px] md:text-[19px] px-[12px] sm:px-[16px] py-[5px] sm:py-[6px] rounded-full border transition-all duration-200 ${
                  active
                    ? 'bg-[#7d2238] text-[#fdf3f4] border-[#7d2238] scale-105 shadow-md'
                    : 'bg-transparent text-[#f4dfe1] border-[#f4dfe1]/35 hover:border-[#7d2238] hover:text-[#7d2238]'
                }`}
              >
                {cat} ({count})
              </button>
            )
          })}
        </div>

        {/* Spiral notebook wrapper */}
        <div className="relative w-full max-w-[920px]">
          {/* Vertically centered side stickers strictly in dark espresso margins */}
          <img
            src="https://framerusercontent.com/images/EYbfG6roNwIxhPystqzDKOK4.png?width=401&height=464"
            alt="Flower doodle"
            className="desk-sticker hidden xl:block absolute -left-[98px] 2xl:-left-[150px] top-1/2 -translate-y-1/2 w-[84px] 2xl:w-[120px] h-auto object-contain pointer-events-none"
            loading="lazy"
          />
          <img
            src="https://framerusercontent.com/images/Y6jrcs7yZkqh9sRA4eMYaPQ96pk.png?width=408&height=326"
            alt="Leaf doodle"
            className="desk-sticker hidden xl:block absolute -right-[98px] 2xl:-right-[150px] top-1/2 -translate-y-1/2 w-[84px] 2xl:w-[120px] h-auto object-contain pointer-events-none"
            loading="lazy"
          />
          <img
            src="https://framerusercontent.com/images/dxUPUyUpNCjMQjpL1pejQpnZ8e0.png?width=207&height=227"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -top-[96px] left-[24px] w-[76px] h-[76px] object-contain"
            loading="lazy"
          />
          <img
            src="https://framerusercontent.com/images/1bgfRN59yDW2dmlsTzqYiJIdnk.png?width=138&height=142"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -top-[96px] right-[24px] w-[76px] h-[76px] object-contain"
            loading="lazy"
          />

          <div
            aria-hidden="true"
            className="relative z-20 mx-auto w-[96%] h-[41px] -mb-[14px]"
            style={{
              backgroundImage:
                'url("https://framerusercontent.com/images/xyUE8rMT3IDjOHLFbBQu5Ct7AqY.png?width=165&height=101")',
              backgroundSize: '69.5px auto',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'center bottom',
            }}
          />

          <div className="relative z-10 bg-[#f4dfe1] text-[#1d1210] rounded-b-[22px] sm:rounded-b-[28px] rounded-t-[10px] px-[14px] sm:px-[32px] md:px-[42px] lg:px-[48px] pt-[36px] sm:pt-[46px] pb-[36px] sm:pb-[52px] shadow-[0_26px_54px_rgba(0,0,0,0.5)] border border-[#ffeff1]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px] sm:gap-[20px]">
              {visibleRepos.map((repo) => (
                <article
                  key={repo.name}
                  className="group flex flex-col justify-between rounded-[14px] bg-[#fdf3f4] border border-[#7d2238]/25 p-[16px] sm:p-[20px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md min-w-0"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-[6px] min-w-0">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-serif-extra font-semibold text-[19px] sm:text-[22px] lg:text-[23px] leading-[1.15] text-[#1d1210] hover:text-[#7d2238] transition-colors break-words min-w-0"
                      >
                        {repo.name}
                      </a>
                      {repo.pinned && (
                        <span className="shrink-0 font-pixel text-[9px] px-[6px] py-[3px] rounded-[4px] bg-[#7d2238] text-[#fdf3f4] tracking-wider">
                          PINNED
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-geist-mono text-[11px] text-[#7d2238] mb-[8px]">
                      <span>{repo.language}</span>
                      <span>•</span>
                      <span>{repo.category}</span>
                      {repo.stars > 0 && (
                        <>
                          <span>•</span>
                          <span>★ {repo.stars}</span>
                        </>
                      )}
                      <span className="text-[#1d1210]/45">• {repo.updated}</span>
                    </div>

                    <p className="font-averia text-[15px] leading-[1.45] text-[#1d1210]/82">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-[14px] pt-[10px] border-t border-dashed border-[#7d2238]/25">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="font-geist-mono text-[10px] px-[7px] py-[2px] rounded-full bg-[#7d2238]/10 text-[#7d2238]"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 font-hand text-[17px]">
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#7d2238] underline underline-offset-4 hover:opacity-75"
                        >
                          Live ↗
                        </a>
                      )}
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#1d1210]/75 hover:text-[#7d2238] underline underline-offset-4"
                      >
                        Code ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {hasMore && (
              <div className="flex justify-center mt-[34px]">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCategory((prev) =>
                      prev === selectedCategory ? null : selectedCategory,
                    )
                  }
                  className="cursor-pointer font-hand text-[20px] px-[26px] py-[10px] rounded-full bg-[#7d2238] text-[#fdf3f4] border border-[#7d2238] shadow-[0_10px_20px_rgba(125,34,56,0.28)] hover:bg-[#5b1627] hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  {isExpanded ? 'Show less ↑' : `More projects (+${hiddenCount}) ↓`}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom 3 balanced doodles strictly in dark espresso area */}
        <div className="flex items-center justify-center gap-[24px] sm:gap-[56px] mt-[48px] sm:mt-[72px] mb-[12px]">
          <img
            src="https://framerusercontent.com/images/FRkj7J6yOqj9bBSMBJF7zdRGrY.png?width=381&height=325"
            alt="Retro computer doodle"
            className="desk-sticker w-[84px] sm:w-[116px] h-[84px] sm:h-[116px] object-contain"
            loading="lazy"
          />
          <img
            src="https://framerusercontent.com/images/2q6tDvIvgBpR9WPCRBGX1bx81CY.png?width=312&height=303"
            alt="Sketch doodle"
            className="desk-sticker hidden sm:block w-[116px] h-[116px] object-contain"
            loading="lazy"
          />
          <img
            src="https://framerusercontent.com/images/OrI0yvuP8iENTvaQ0zYfdI2YySM.png?width=220&height=295"
            alt="Gundam head doodle"
            className="desk-sticker w-[84px] sm:w-[116px] h-[84px] sm:h-[116px] object-contain"
            loading="lazy"
          />
        </div>
      </section>

      <MarqueeFooter showSignature />
    </main>
  )
}
