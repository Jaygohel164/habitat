import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import HomePage from '@/app/page'
import DesignSystemPage from '@/app/design-system/page'
import { MobileActionBar } from '@/components/site/contact-actions'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { business } from '@/content/business'
import { propertySummaries } from '@/lib/content'

/** Full pages with the real layout chrome, for design review. */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader name={business.name} phone={business.contact.phone} homes={propertySummaries()} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter business={business} count={propertySummaries().length} />
      <MobileActionBar phone={business.contact.phone} />
    </div>
  )
}

const meta = {
  title: 'Pages',
  parameters: { layout: 'fullscreen' },
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Home: Story = {
  render: () => (
    <Shell>
      <HomePage />
    </Shell>
  ),
  play: async ({ canvas }) => {
    // The wordmark is the page title (the split letters are aria-hidden decoration)
    await expect(canvas.getByRole('heading', { level: 1, name: /^Dwarkesh PG/ })).toBeVisible()
    await expect(canvas.getAllByText('Your comfort zone, away from your hometown.').length).toBeGreaterThan(0)
  },
}

export const HomeMobile: Story = {
  ...Home,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

export const DesignSystem: Story = {
  render: () => (
    <Shell>
      <DesignSystemPage />
    </Shell>
  ),
}
