import { setRequestLocale } from 'next-intl/server'

import { RegisterForm } from '@/features/auth/components/register-form'
import { toSafeNextPath } from '@/features/auth/next-path'

export default async function RegisterPage({
  params,
  searchParams,
}: PageProps<'/[locale]/register'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const query = await searchParams
  const next = toSafeNextPath(typeof query.next === 'string' ? query.next : null) ?? undefined

  return <RegisterForm next={next} />
}
