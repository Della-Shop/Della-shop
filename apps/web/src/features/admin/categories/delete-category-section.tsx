import type { FC } from 'react'
import { ConfirmDialog } from '@/features/admin/layout/confirm-dialog'
import { productCountLabel } from './product-count-label'

type DeleteCategorySectionProps = {
  categoryName: string
  productCount: number
  error: string | undefined
  onDelete: () => void
}

/** Eliminar solo se ofrece sin productos (RN-10). Con productos explica qué hacer. */
export const DeleteCategorySection: FC<DeleteCategorySectionProps> = ({
  categoryName,
  productCount,
  error,
  onDelete,
}) => {
  if (productCount > 0) {
    return (
      <p className="text-ink-soft text-center text-sm">
        Tiene {productCountLabel(productCount)}, por eso no se puede eliminar. Puedes ocultarla.
      </p>
    )
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <ConfirmDialog
        triggerLabel="Eliminar categoría"
        title={`¿Eliminar ${categoryName}?`}
        description="No se puede deshacer. Si la necesitas otra vez, tendrás que crearla."
        confirmLabel="Sí, eliminar"
        onConfirm={onDelete}
      />
      {error && (
        <p role="alert" className="text-brand text-sm font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
