type IconProps = { size?: number; className?: string; style?: React.CSSProperties }

const base = (size = 22) => ({
  width: size, height: size, viewBox: '0 0 24 24',
  fill: 'none', stroke: 'currentColor', strokeWidth: 1.8,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
})

export const CakeIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M12 3v2M5 21h14a2 2 0 0 0 2-2v-5H3v5a2 2 0 0 0 2 2Z" />
    <path d="M3 14c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" transform="translate(-1 0)" />
    <path d="M9 9c0-1 .5-2 1.5-2.5C10.5 5 11 4 12 4s1.5 1 1.5 2.5C14.5 7 15 8 15 9" />
    <path d="M12 9v3" />
  </svg>
)

export const GiftIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
    <path d="M12 8v12" />
    <path d="M12 8S10.5 4 8.5 4 6 6 8 8h4Z" />
    <path d="M12 8s1.5-4 3.5-4S18 6 16 8h-4Z" />
  </svg>
)

export const GemIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
    <path d="M2 9h20" />
    <path d="M12 3 9 9l3 12 3-12-3-6Z" />
  </svg>
)

export const SparkleIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z" />
    <path d="M19 15l.7 2.1L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.9L19 15Z" />
  </svg>
)

export const LeafIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M11 20A7 7 0 0 1 4 13c0-5 5-9 16-9 0 9-4 14-9 14Z" />
    <path d="M4 20c4-4 6-6 12-9" />
  </svg>
)

export const FlowerIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 9.5c0-2-1-4-2.5-4S7 7 8 8.5 12 9.5 12 9.5Z" />
    <path d="M14.5 12c2 0 4-1 4-2.5S17 7 15.5 8s-1 4-1 4Z" />
    <path d="M12 14.5c0 2-1 4-2.5 4S7 17 8 15.5s4-1 4-1Z" />
    <path d="M9.5 12c-2 0-4 1-4 2.5S7 17 8.5 16s1-4 1-4Z" />
  </svg>
)

export const RattleIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <circle cx="12" cy="8" r="5" />
    <path d="M12 13v7M9 20h6" />
    <path d="M10 8h.01M14 8h.01M12 6v4" />
  </svg>
)

export const SquareIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M8 9h8M8 12h8M8 15h8" />
  </svg>
)

export const BagIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
)

export const CheckIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M4 12l5 5L20 6" />
  </svg>
)

export const StarIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style} fill="currentColor" stroke="none">
    <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 20.5l1.4-6.8L2.2 9l6.9-.7L12 2Z" />
  </svg>
)

export const PhoneIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
)

export const MailIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)

export const PinIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const ClockIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

export const CalendarIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v4M16 3v4" />
  </svg>
)

export const UploadIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M12 16V4M8 8l4-4 4 4" />
    <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
)

export const ChatIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-9a8 8 0 0 1 8-8h2a8 8 0 0 1 8 6Z" />
    <path d="M8 11h.01M12 11h.01M16 11h.01" />
  </svg>
)

export const CloseIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const MenuIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const TrophyIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M7 4h10v6a5 5 0 0 1-10 0V4Z" />
    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
    <path d="M12 15v3M9 21h6M10 21v-3h4v3" />
  </svg>
)

export const HeartIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M12 21s-7-5-7-11a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 6-7 11-7 11Z" />
  </svg>
)

export const TruckIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
)

export const ChevronRight = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M9 6l6 6-6 6" />
  </svg>
)

export const PlusIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const MinusIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M5 12h14" />
  </svg>
)

export const TrashIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
  </svg>
)

export const FacebookIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style} fill="currentColor" stroke="none">
    <path d="M14 8h2V5h-2c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.2l.8-3H14V8.5c0-.3.2-.5.5-.5H14Z" />
  </svg>
)

export const InstagramIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
)

export const SendIcon = ({ size, className, style }: IconProps) => (
  <svg {...base(size)} className={className} style={style}>
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z" />
  </svg>
)
