import { NotFoundMessage } from '@/features/layout/not-found-message'

const NotFound = () => {
  return (
    <main className="flex flex-1 items-center">
      <NotFoundMessage
        title="Esta página no existe"
        text="Revisa el enlace o sigue mirando el catálogo."
      />
    </main>
  )
}

export default NotFound
