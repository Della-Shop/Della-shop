import { NotFoundMessage } from '@/features/layout/not-found-message'

const StoreNotFound = () => {
  return (
    <NotFoundMessage
      title="No encontramos ese producto"
      text="Puede que ya no esté en el catálogo o que el enlace tenga un error."
    />
  )
}

export default StoreNotFound
