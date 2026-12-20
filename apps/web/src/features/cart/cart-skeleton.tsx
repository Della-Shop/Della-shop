import type { FC } from 'react'

const SKELETON_LINES = 2

export const CartSkeleton: FC = () => {
  return (
    <div aria-hidden="true" className="flex flex-col gap-6">
      {Array.from({ length: SKELETON_LINES }, (_, index) => (
        <div key={index} className="flex gap-4">
          <div className="bg-surface-soft size-27 animate-pulse rounded-3xl" />
          <div className="flex flex-1 flex-col gap-3 pt-1">
            <div className="bg-surface-soft h-5 w-2/3 animate-pulse rounded-full" />
            <div className="bg-surface-soft h-4 w-1/3 animate-pulse rounded-full" />
            <div className="bg-surface-soft mt-auto h-11 w-24 animate-pulse rounded-full" />
          </div>
        </div>
      ))}
      <div className="bg-surface-soft h-36 animate-pulse rounded-3xl" />
    </div>
  )
}
