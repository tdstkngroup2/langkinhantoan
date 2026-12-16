import React from 'react';

export const TitleCoralSpark: React.FC = () => (
  <span className="site-title-spark" aria-hidden="true">
    <svg viewBox="0 0 28 24" width="24" height="20" fill="none">
      <path d="M4 10L12 4" stroke="#D97970" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M6 15L19 11" stroke="#D97970" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5 20L14 19" stroke="#D97970" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  </span>
);

export const BotanicalCornerLeft: React.FC = () => (
  <svg
    className="site-foliage site-foliage-left"
    viewBox="0 0 220 130"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M-10 130C-10 86 24 62 62 72C82 52 120 58 136 88C164 82 194 98 206 130H-10Z"
      fill="#DCE9D9"
      opacity="0.88"
    />
    <path
      d="M-10 130C8 96 42 86 72 98C92 84 124 94 140 130H-10Z"
      fill="#C9DEC4"
      opacity="0.72"
    />
    <circle cx="48" cy="94" r="7" fill="#FFFDFB" stroke="#D8BFB4" strokeWidth="1.4" />
    <circle cx="48" cy="94" r="2.6" fill="#F3C5BD" />
    <circle cx="116" cy="108" r="6" fill="#F5DCD7" stroke="#D8BFB4" strokeWidth="1.2" />
    <circle cx="116" cy="108" r="2.2" fill="#FFFDFB" />
    <path
      d="M168 62L171 69L178 72L171 75L168 82L165 75L158 72L165 69L168 62Z"
      fill="#F3E2BD"
      stroke="#C8A97E"
      strokeWidth="1"
    />
  </svg>
);

export const BotanicalCornerRight: React.FC = () => (
  <svg
    className="site-foliage site-foliage-right"
    viewBox="0 0 220 130"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M230 130C230 82 192 58 154 70C132 50 96 60 80 90C52 84 22 100 12 130H230Z"
      fill="#DCE9D9"
      opacity="0.88"
    />
    <path
      d="M230 130C212 96 176 86 146 98C124 84 94 96 80 130H230Z"
      fill="#C9DEC4"
      opacity="0.72"
    />
    <circle cx="174" cy="92" r="7" fill="#FFFDFB" stroke="#D8BFB4" strokeWidth="1.4" />
    <circle cx="174" cy="92" r="2.6" fill="#F3C5BD" />
    <circle cx="102" cy="108" r="6" fill="#F3E2BD" stroke="#D8BFB4" strokeWidth="1.2" />
    <circle cx="102" cy="108" r="2.2" fill="#FFFDFB" />
    <path
      d="M44 58L47 65L54 68L47 71L44 78L41 71L34 68L41 65L44 58Z"
      fill="#F3E2BD"
      stroke="#C8A97E"
      strokeWidth="1"
    />
  </svg>
);
