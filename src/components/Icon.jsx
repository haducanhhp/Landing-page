// Bộ icon SVG nội tuyến (stroke), tránh phụ thuộc thư viện ngoài.
const paths = {
  braces: (
    <>
      <path d="M5 8V6a2 2 0 0 1 2-2h2" />
      <path d="M15 4h2a2 2 0 0 1 2 2v2" />
      <path d="M19 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M9 20H7a2 2 0 0 1-2-2v-2" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <circle cx="8" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="16" cy="12" r="1.4" />
    </>
  ),
  implant: (
    <>
      <path d="M12 3c-2.5 0-4 1.5-4 4 0 2 1 3 1.5 5" />
      <path d="M12 3c2.5 0 4 1.5 4 4 0 2-1 3-1.5 5" />
      <path d="M10 13h4" />
      <path d="M11 17l1 4 1-4" />
      <path d="M10.5 17h3" />
    </>
  ),
  crown: (
    <>
      <path d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" />
      <line x1="6" y1="19" x2="18" y2="19" />
    </>
  ),
  whitening: (
    <>
      <path d="M12 4C8.5 4 7 5.5 5 5.5 3.5 5.5 3 7 3 9c0 3 1 5 2 7 .8 1.6 1.4 3 2 3s.8-1.5 1-2.5c.2-1 .6-1.5 2-1.5s1.8.5 2 1.5c.2 1 .4 2.5 1 2.5s1.2-1.4 2-3c1-2 2-4 2-7 0-2-.5-3.5-2-3.5-2 0-3.5-1.5-5-1.5z" />
      <path d="M16 3l.7 1.3L18 5l-1.3.7L16 7l-.7-1.3L14 5l1.3-.7L16 3z" />
    </>
  ),
  wisdom: (
    <>
      <path d="M12 4C8.5 4 7 5.5 5 5.5 3.5 5.5 3 7 3 9c0 3 1 5 2 7 .8 1.6 1.4 3 2 3s.8-1.5 1-2.5c.2-1 .6-1.5 2-1.5s1.8.5 2 1.5c.2 1 .4 2.5 1 2.5s1.2-1.4 2-3c1-2 2-4 2-7 0-2-.5-3.5-2-3.5-2 0-3.5-1.5-5-1.5z" />
      <line x1="17" y1="14" x2="22" y2="19" />
      <line x1="22" y1="14" x2="17" y2="19" />
    </>
  ),
  root: (
    <>
      <path d="M12 4C9 4 7.5 5.5 6 5.5 4.5 5.5 4 7 4 9c0 2.5 1 4 1.8 6 .5 1.2.9 2.4 1.4 3.2.4.6.9.8 1.3.3.5-.6.7-2 1-3.5.2-1 .8-1.5 2.5-1.5" />
      <path d="M12 4c1.5 0 2.5.6 3.4 1.4" />
      <path d="M14 11c2 1 3.5 3 4 6 .2 1.2-.2 2.4-1 3-.8.5-1.8.2-2.2-.8-.5-1.2-.6-2.6-1.8-3.2" />
    </>
  ),
  doctor: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
      <path d="M12 12v3" />
      <path d="M10.5 13.5h3" />
    </>
  ),
  tech: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <line x1="8" y1="20" x2="16" y2="20" />
      <line x1="12" y1="16" x2="12" y2="20" />
      <path d="M7 10l2 2 2-3 2 4 2-3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  price: (
    <>
      <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0l-6.2-6.2a2 2 0 0 1-.6-1.4V5a2 2 0 0 1 2-2h7.6a2 2 0 0 1 1.4.6l5.8 5.8a2 2 0 0 1 0 2.8z" />
      <circle cx="8.5" cy="8.5" r="1.5" />
    </>
  ),
  phone: (
    <>
      <path d="M5 4h3l1.5 5-2 1.5a12 12 0 0 0 6 6l1.5-2 5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="8" y1="3" x2="8" y2="6" />
      <line x1="16" y1="3" x2="16" y2="6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  check: <path d="M5 12l4 4 10-10" />,
  chevron: <path d="M6 9l6 6 6-6" />,
}

export default function Icon({ name, className = 'w-6 h-6', ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
