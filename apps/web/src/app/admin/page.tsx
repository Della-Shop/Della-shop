import { redirect } from 'next/navigation'
import { routes } from '@/lib/routes'

const AdminPage = () => {
  redirect(routes.adminProducts)
}

export default AdminPage
