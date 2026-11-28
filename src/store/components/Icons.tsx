import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export const SearchIcon = (props: IconProps) => (
  <Base {...props}><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></Base>
)
export const UserIcon = (props: IconProps) => (
  <Base {...props}><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="8" r="4" /></Base>
)
export const HeartIcon = ({ filled, ...props }: IconProps & { filled?: boolean }) => (
  <Base {...props} fill={filled ? 'currentColor' : 'none'}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  </Base>
)
export const BagIcon = (props: IconProps) => (
  <Base {...props}><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></Base>
)
export const MenuIcon = (props: IconProps) => (
  <Base {...props}><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></Base>
)
export const CloseIcon = (props: IconProps) => (
  <Base {...props}><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></Base>
)
export const ChevronLeftIcon = (props: IconProps) => (
  <Base {...props}><polyline points="15 6 9 12 15 18" /></Base>
)
export const ChevronRightIcon = (props: IconProps) => (
  <Base {...props}><polyline points="9 6 15 12 9 18" /></Base>
)
export const ChevronDownIcon = (props: IconProps) => (
  <Base {...props}><polyline points="6 9 12 15 18 9" /></Base>
)
export const PlusIcon = (props: IconProps) => (
  <Base {...props}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Base>
)
export const MinusIcon = (props: IconProps) => (
  <Base {...props}><line x1="5" y1="12" x2="19" y2="12" /></Base>
)
export const CheckIcon = (props: IconProps) => (
  <Base {...props}><polyline points="5 12 10 17 19 7" /></Base>
)
export const ArrowRightIcon = (props: IconProps) => (
  <Base {...props}><line x1="4" y1="12" x2="20" y2="12" /><polyline points="14 6 20 12 14 18" /></Base>
)
export const FilterIcon = (props: IconProps) => (
  <Base {...props}><line x1="4" y1="6" x2="20" y2="6" /><line x1="7" y1="12" x2="17" y2="12" /><line x1="10" y1="18" x2="14" y2="18" /></Base>
)
export const TruckIcon = (props: IconProps) => (
  <Base {...props}><path d="M1 5h13v12H1z" /><path d="M14 9h4l3 3v5h-7z" /><circle cx="5.5" cy="18.5" r="2" /><circle cx="17.5" cy="18.5" r="2" /></Base>
)
export const ShieldIcon = (props: IconProps) => (
  <Base {...props}><path d="M12 3 5 6v5c0 4.5 3 7.5 7 10 4-2.5 7-5.5 7-10V6l-7-3Z" /><polyline points="9 12 11 14 15 10" /></Base>
)
export const HeadsetIcon = (props: IconProps) => (
  <Base {...props}><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1" /><rect x="17" y="13" width="4" height="6" rx="1" /><path d="M20 19a3 3 0 0 1-3 3h-3" /></Base>
)
export const CardIcon = (props: IconProps) => (
  <Base {...props}><rect x="2" y="5" width="20" height="14" rx="1" /><line x1="2" y1="10" x2="22" y2="10" /></Base>
)
export const InstagramIcon = (props: IconProps) => (
  <Base {...props}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></Base>
)
export const WhatsappIcon = (props: IconProps) => (
  <Base {...props}><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.5 8.5c0 4 3 7 7 7l1-2-2-1-1 1c-1 0-2.5-1.5-2.5-2.5l1-1-1-2-2.5 1Z" /></Base>
)
