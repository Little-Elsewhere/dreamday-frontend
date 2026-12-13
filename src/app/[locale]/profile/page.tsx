import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server'

import { getCurrentUser } from '@/features/auth/current-user'
import { AvatarForm } from '@/features/profile/components/avatar-form'
import { DisplayNameForm } from '@/features/profile/components/display-name-form'
import { redirect } from '@/i18n/navigation'

export default async function ProfilePage({ params }: PageProps<'/[locale]/profile'>) {
  const { locale } = await params
  setRequestLocale(locale)
  const user = await getCurrentUser()
  if (!user) {
    redirect({ href: '/login?next=/profile', locale })
    return null
  }
  const t = await getTranslations('profile')
  const format = await getFormatter()

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16 md:px-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-light tracking-tight md:text-4xl">{t('title')}</h1>
        <p className="text-muted-foreground">{t('subtitle')}</p>
      </div>
      <div className="bg-card flex flex-col divide-y rounded-2xl border">
        <div className="flex flex-col gap-5 p-6 md:p-8">
          <h2 className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
            {t('avatar.title')}
          </h2>
          <AvatarForm
            userId={user.id}
            displayName={user.display_name}
            avatarUrl={user.avatar_url}
          />
        </div>
        <div className="flex flex-col gap-5 p-6 md:p-8">
          <DisplayNameForm displayName={user.display_name} />
        </div>
        <dl className="grid gap-5 p-6 sm:grid-cols-2 md:p-8">
          <div className="flex flex-col gap-1">
            <dt className="text-muted-foreground text-sm">{t('details.email')}</dt>
            <dd>{user.email}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-muted-foreground text-sm">{t('details.createdAt')}</dt>
            <dd>{format.dateTime(new Date(user.created_at), { dateStyle: 'long' })}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
