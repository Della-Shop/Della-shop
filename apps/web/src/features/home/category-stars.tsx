import type { FC } from 'react'
import Link from 'next/link'
import type { Category } from '@della/contracts'
import { Container } from '@/components/ui/container'
import { CategoryStarImage } from '@/features/catalog/category-star-image'
import { routes } from '@/lib/routes'

type CategoryStarProps = {
  category: Category
}

const CategoryStar: FC<CategoryStarProps> = ({ category }) => {
  return (
    <li>
      <Link
        href={routes.category(category.slug)}
        className="group flex flex-col items-center gap-2 text-sm font-medium md:gap-3 md:text-lg md:font-semibold"
      >
        <CategoryStarImage
          imageUrl={category.imageUrl}
          className="size-20 transition-transform duration-200 ease-out group-hover:-rotate-6 group-active:scale-95 md:size-40"
        />
        {category.name}
      </Link>
    </li>
  )
}

type CategoryStarsProps = {
  categories: Category[]
}

export const CategoryStars: FC<CategoryStarsProps> = ({ categories }) => {
  return (
    <nav aria-label="Comprar por categoría">
      <Container className="pt-8 md:pt-16">
        <ul className="flex justify-between md:justify-around">
          {categories.map((category) => (
            <CategoryStar key={category.id} category={category} />
          ))}
        </ul>
      </Container>
    </nav>
  )
}
