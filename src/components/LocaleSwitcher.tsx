// - Paraglide docs: https://inlang.com/m/gerre34r/library-inlang-paraglideJs
// - Router example: https://github.com/TanStack/router/tree/main/examples/react/i18n-paraglide#switching-locale
import { Button } from '@primereact/ui/button'

import { m } from '#/paraglide/messages'
import { getLocale, locales, setLocale } from '#/paraglide/runtime'

export default function ParaglideLocaleSwitcher() {
  const currentLocale = getLocale()

  return (
    <div className="flex items-center gap-2" role="group" aria-label={m.language_label()}>
      <div className="flex gap-1">
        {locales.map((locale) => (
          <Button
            key={locale}
            type="button"
            size="small"
            rounded
            severity={locale === currentLocale ? undefined : 'secondary'}
            variant={locale === currentLocale ? undefined : 'outlined'}
            aria-pressed={locale === currentLocale}
            onClick={() => setLocale(locale)}
          >
            {locale.toUpperCase()}
          </Button>
        ))}
      </div>
    </div>
  )
}
