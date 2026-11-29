import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import RegisterPage from '@/app/register/page'
import VehiclesPage from '@/app/customer/vehicles/page'
import { ExitForm } from '@/app/staff/exit/ExitForm'
import { I18nProvider } from '@/components/I18nProvider'
import { getDict } from '@/i18n'

vi.mock('next/navigation', () => ({ useRouter: () => ({}) }))
vi.stubGlobal('React', await import('react'))

it.each([
  ['en', ['Student', 'Motorbike', 'Gate 1']],
  ['vi', ['Sinh viên', 'Xe máy', 'Cổng 1']],
] as const)('renders translated closed dropdowns in %s', (lang, labels) => {
  const selectedLabels = [RegisterPage, VehiclesPage, ExitForm].map((Component) => {
    const html = renderToStaticMarkup(
      createElement(I18nProvider, {
        lang,
        dict: getDict(lang),
        children: createElement(Component),
      }),
    )
    return html.match(/data-slot="select-value"[^>]*>([^<]*)<\/span>/)?.[1]
  })

  expect(selectedLabels).toEqual(labels)
})
