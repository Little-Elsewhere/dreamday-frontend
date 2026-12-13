import { getTranslations } from 'next-intl/server'

import { LocaleSwitcher } from '@/components/locale-switcher'
import { buttonVariants } from '@/components/ui/button'
import { UserMenu } from '@/components/user-menu'
import { getCurrentUser } from '@/features/auth/current-user'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export async function SiteHeader() {
  const t = await getTranslations('header')
  const user = await getCurrentUser()

  return (
    <header className="bg-background/85 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <Link
          href={user ? '/trips' : '/'}
          aria-label={t('home')}
          className="text-sm font-medium tracking-[0.3em] uppercase"
        >
          Dreamday
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          {user ? (
            <>
              <Link
                href="/trips"
                className="text-muted-foreground hover:text-foreground hidden text-sm transition-colors sm:inline"
              >
                {t('trips')}
              </Link>
              <UserMenu
                userId={user.id}
                displayName={user.display_name}
                email={user.email}
                avatarUrl={user.avatar_url}
              />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: 'ghost' }), 'hidden sm:inline-flex')}
              >
                {t('login')}
              </Link>
              <Link href="/register" className={cn(buttonVariants(), 'h-9 px-4 sm:h-11 sm:px-5')}>
                {t('register')}
              </Link>
            </>
          )}
          <LocaleSwitcher label={t('language')} />
        </div>
      </div>
    </header>
  )
}
