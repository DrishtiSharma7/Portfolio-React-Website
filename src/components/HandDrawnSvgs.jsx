import React from 'react'

/**
 * Exact hand-drawn active circle SVG extracted from jackiezhang.co.za
 */
export function NavCircleSvg({ className = '', style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="-6 -6 108 58"
      overflow="visible"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="draw-circle"
        d="M 81.49 16.931 C 81.49 1.676 14.701 -11.069 1.021 14.985 C -12.659 41.038 116.452 46.71 69.49 8.931"
        stroke="#f4dfe1"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(7.01 3.931)"
      />
    </svg>
  )
}

/**
 * Hand-drawn squiggly underline for active nav links (/work and /about)
 */
export function NavUnderlineSvg({ className = '', width = 60 }) {
  return (
    <svg
      className={className}
      width={width}
      height="6"
      viewBox={`0 0 ${width} 6`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={`M 2 3.5 C ${width * 0.25} 1.5, ${width * 0.5} 5.2, ${width * 0.78} 2.6 C ${width * 0.88} 1.8, ${width - 4} 3.2, ${width - 2} 3.4`}
        stroke="#f4dfe1"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Hand-drawn "Drishti :)" signature SVG matching the hero, polaroid, cover, and footer
 */
export function DrishtiSignatureSvg({ className = '', color = '#7d2238' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 250 76"
      fill="none"
      aria-label="Drishti :)"
      role="img"
    >
      {/* Stylized brush-script D */}
      <path
        d="M 18 16 L 16 56"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M 8 20 C 30 11, 62 12, 65 34 C 68 54, 40 62, 11 54"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* R */}
      <path
        d="M 76 54 L 77 31 C 87 28, 97 30, 96 38 C 95 44, 86 45, 77 44 L 97 54"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* I */}
      <path
        d="M 107 31 L 106 54 M 102 31 L 112 31 M 101 54 L 111 54"
        stroke={color}
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      {/* S */}
      <path
        d="M 134 34 C 127 29, 117 31, 118 37 C 119 42, 134 42, 134 48 C 134 54, 122 56, 116 51"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* H */}
      <path
        d="M 145 30 L 144 54 M 161 30 L 160 54 M 145 42 L 160 41"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* T */}
      <path
        d="M 169 31 L 188 30 M 179 31 L 178 54"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* I */}
      <path
        d="M 197 31 L 196 54 M 192 31 L 202 31 M 191 54 L 201 54"
        stroke={color}
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      {/* Tiny tilted smiley :) */}
      <circle cx="218" cy="34" r="2.3" fill={color} />
      <circle cx="228" cy="32" r="2.3" fill={color} />
      <path
        d="M 213 43 C 220 50, 231 48, 235 39"
        stroke={color}
        strokeWidth="2.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Hand-drawn rounded checkbox outline SVG
 */
export function CheckboxOutlineSvg({ className = '' }) {
  return (
    <svg
      className={className}
      width="20"
      height="19"
      viewBox="0 0 22 21"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 3.2 2.4 C 7.8 1.6, 14.5 1.8, 18.8 2.6 C 20.1 2.9, 20.4 4.2, 20.1 8.5 C 19.8 12.6, 20.0 16.2, 19.2 18.0 C 18.6 19.3, 15.8 19.4, 11.0 19.2 C 6.2 19.0, 3.0 19.5, 2.2 18.2 C 1.5 16.9, 1.8 12.0, 1.9 7.8 C 2.0 4.4, 1.9 2.7, 3.2 2.4 Z"
        stroke="#7d2238"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Exact checked checkmark SVG extracted from jackiezhang.co.za
 */
export function CheckmarkSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 34 34"
      fill="none"
      role="presentation"
      aria-hidden="true"
    >
      <path
        className="draw-check"
        d="M 0 7.5 C 0 7.5 3.631 12.5 5 12.5 C 9.794 3.155 13 0 13 0"
        stroke="#7d2238"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(10.5 10.5)"
      />
    </svg>
  )
}

/**
 * Hand-drawn "let's chat!" button border SVG
 */
export function HandDrawnButtonBorderSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 151 51"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 6.5 4.2 C 38 2.1, 114 2.4, 144.2 4.6 C 148.2 4.9, 148.9 10.4, 148.1 25.5 C 147.4 39.2, 147.8 45.6, 142.8 47.0 C 110.2 48.6, 37.5 48.4, 7.6 46.8 C 3.0 46.5, 2.2 40.5, 2.6 25.2 C 2.9 10.4, 2.8 4.5, 6.5 4.2 Z"
        stroke="#7d2238"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Perforated tear line SVG used on the event ticket stub
 */
export function TicketTearLineSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 21 382"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="10.5"
        y1="0"
        x2="10.5"
        y2="382"
        stroke="#f4dfe1"
        strokeWidth="2.2"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
    </svg>
  )
}
