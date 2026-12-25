import type { FC, ReactNode } from 'react'

type IconProps = {
  className?: string
}

type BaseIconProps = IconProps & {
  children: ReactNode
}

const BaseIcon: FC<BaseIconProps> = ({ className, children }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className ?? 'size-6'}
    >
      {children}
    </svg>
  )
}

export const SearchIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </BaseIcon>
  )
}

export const BagIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </BaseIcon>
  )
}

export const HomeIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m4 11 8-7 8 7v9h-5v-6H9v6H4z" />
    </BaseIcon>
  )
}

export const GridIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </BaseIcon>
  )
}

export const ChatIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M4 20l1.3-4A8 8 0 1 1 8.5 19L4 20Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
    </BaseIcon>
  )
}

export const PlusIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  )
}

export const CheckIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m5 12 5 5 9-10" />
    </BaseIcon>
  )
}

export const TruckIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
      <circle cx="7.5" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </BaseIcon>
  )
}

export const MinusIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M5 12h14" />
    </BaseIcon>
  )
}

export const TrashIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M4 7h16M10 11v6M14 11v6" />
      <path d="M6 7l1 13h10l1-13M9 7V4h6v3" />
    </BaseIcon>
  )
}

export const BoxIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m4 8 8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" />
    </BaseIcon>
  )
}

export const ListIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
    </BaseIcon>
  )
}

export const ChevronRightIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m9 5 7 7-7 7" />
    </BaseIcon>
  )
}

export const ChevronLeftIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m15 5-7 7 7 7" />
    </BaseIcon>
  )
}

export const EditIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m4 20 1-4L16 5l3 3L8 19z" />
    </BaseIcon>
  )
}

export const CameraIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </BaseIcon>
  )
}

export const CloseIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </BaseIcon>
  )
}

export const ChevronUpIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m5 15 7-7 7 7" />
    </BaseIcon>
  )
}

export const ChevronDownIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="m5 9 7 7 7-7" />
    </BaseIcon>
  )
}

export const TagIcon: FC<IconProps> = ({ className }) => {
  return (
    <BaseIcon className={className}>
      <path d="M4 4h8l8 8-8 8-8-8z" />
      <path d="M8.5 8.5h.01" />
    </BaseIcon>
  )
}
