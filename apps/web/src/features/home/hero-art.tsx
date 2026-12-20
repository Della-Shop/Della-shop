import type { CSSProperties, FC } from 'react'
import Image from 'next/image'
import type { ProductSummary } from '@della/contracts'
import { Sparkle } from '@/components/brand/sparkle'
import { formatPrice } from '@/lib/format-price'

// Composición de la portada, tomada del diseño en Figma. Las posiciones son
// porcentajes del cuadro de la estrella, para que escale igual en celular y computador.

type ArtPiece = {
  src: string
  left: number
  top: number
  width: number
  rotate?: number
}

const ART_PIECES: ArtPiece[] = [
  { src: '/ilustraciones/aceite.svg', left: 48, top: 23, width: 32 },
  { src: '/ilustraciones/labial.svg', left: 27, top: 23, width: 32, rotate: 8 },
  { src: '/ilustraciones/paleta.svg', left: 32, top: 47, width: 35 },
  { src: '/ilustraciones/mono.svg', left: -6, top: 64, width: 23 },
  { src: '/ilustraciones/bolso.svg', left: 79, top: 64, width: 28 },
  { src: '/ilustraciones/rimel.svg', left: 79, top: 5, width: 23 },
]

type SparklePiece = {
  left: number
  top: number
  width: number
  tone: 'star' | 'star-line'
}

const SPARKLES: SparklePiece[] = [
  { left: -8, top: 31, width: 5, tone: 'star' },
  { left: 100, top: 36, width: 6, tone: 'star' },
  { left: 23, top: 1, width: 4, tone: 'star-line' },
  { left: -10, top: 92, width: 3, tone: 'star-line' },
]

const ENTRANCE_STAGGER_MS = 90

const placement = (left: number, top: number, width: number): CSSProperties => {
  return { left: `${left}%`, top: `${top}%`, width: `${width}%` }
}

type PricePillProps = {
  product: ProductSummary
  style: CSSProperties
}

const PricePill: FC<PricePillProps> = ({ product, style }) => {
  return (
    <p
      className="border-star bg-surface motion-safe:animate-pop-in absolute hidden items-center gap-2 rounded-full border-2 px-4 py-2 text-sm whitespace-nowrap md:flex"
      style={style}
    >
      <span className="font-medium">{product.name}</span>
      <span className="text-brand font-bold">
        {formatPrice(product.salePrice ?? product.price)}
      </span>
    </p>
  )
}

type HeroArtProps = {
  highlightedProducts: ProductSummary[]
}

export const HeroArt: FC<HeroArtProps> = ({ highlightedProducts }) => {
  const [first, second] = highlightedProducts
  return (
    <div className="relative aspect-square w-full" aria-hidden="true">
      <Image
        src="/marca/estrella-color.svg"
        alt=""
        fill
        unoptimized
        loading="eager"
        fetchPriority="high"
        className="motion-safe:animate-pop-in"
      />
      {ART_PIECES.map((piece, index) => (
        <Image
          key={piece.src}
          src={piece.src}
          alt=""
          width={200}
          height={200}
          unoptimized
          loading="eager"
          className="motion-safe:animate-pop-in absolute h-auto"
          style={{
            ...placement(piece.left, piece.top, piece.width),
            rotate: piece.rotate ? `${piece.rotate}deg` : undefined,
            animationDelay: `${(index + 1) * ENTRANCE_STAGGER_MS}ms`,
          }}
        />
      ))}
      {SPARKLES.map((sparkle, index) => (
        <Sparkle
          key={`${sparkle.left}-${sparkle.top}`}
          className={`motion-safe:animate-twinkle absolute ${sparkle.tone === 'star' ? 'text-star' : 'text-star-line'}`}
          style={{
            ...placement(sparkle.left, sparkle.top, sparkle.width),
            animationDelay: `${index * 700}ms`,
          }}
        />
      ))}
      {first && (
        <PricePill product={first} style={{ left: '-2%', top: '13%', animationDelay: '700ms' }} />
      )}
      {second && (
        <PricePill product={second} style={{ left: '73%', top: '94%', animationDelay: '800ms' }} />
      )}
    </div>
  )
}
