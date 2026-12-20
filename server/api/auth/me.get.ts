import { getAdmin } from '../../utils/auth'
export default defineEventHandler(async (event) => {
  const admin = await getAdmin(event)
  return { authenticated: !!admin, email: admin?.email ?? null }
})