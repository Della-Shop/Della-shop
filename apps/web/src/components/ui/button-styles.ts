import { tv, type VariantProps } from 'tailwind-variants'

export const buttonStyles = tv({
  base: 'inline-flex h-13 items-center justify-center gap-2.5 rounded-full px-6 text-base font-semibold whitespace-nowrap transition-[transform,background-color] duration-150 ease-out active:scale-96',
  variants: {
    intent: {
      primary: 'bg-brand text-on-brand hover:bg-brand/90',
      secondary: 'border-2 border-brand bg-surface text-brand hover:bg-surface-soft',
      whatsapp: 'bg-whatsapp text-on-brand hover:bg-whatsapp/90',
    },
    full: { true: 'w-full' },
  },
  defaultVariants: { intent: 'primary' },
})

export type ButtonStyleProps = VariantProps<typeof buttonStyles>
