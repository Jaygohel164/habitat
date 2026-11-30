import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'

import { business } from '@/content/business'
import { propertySummaries } from '@/lib/content'
import { MobileActionBar } from './contact-actions'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

const meta = {
  title: 'Site/Chrome',
  parameters: { layout: 'fullscreen' },
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Header: Story = {
  render: () => <SiteHeader name={business.name} homes={propertySummaries()} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    await expect(canvas.getByRole('link', { name: business.name })).toBeVisible()
    // "Our PGs" opens a list of all five PGs
    const trigger = canvas.getByRole('button', { name: /our pgs/i })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('link', { name: /all 5 PGs/i })).toBeVisible()
    await expect(canvas.getByRole('link', { name: /race course/i })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

export const HeaderMobileMenu: Story = {
  render: () => <SiteHeader name={business.name} homes={propertySummaries()} />,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }))
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog')
    await expect(await within(dialog).findByRole('navigation', { name: 'Mobile' })).toBeInTheDocument()
  },
}

/** Until the owner's number is set, the bar scrolls to Contact. */
export const MobileBarAwaitingNumber: Story = {
  render: () => <MobileActionBar phone={null} />,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /call to book a visit/i })).toHaveAttribute('href', '/#contact')
  },
}

export const MobileBarWithNumber: Story = {
  render: () => <MobileActionBar phone="+910000000000" />,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /call to book a visit/i })).toHaveAttribute('href', 'tel:+910000000000')
  },
}

export const Footer: Story = { render: () => <SiteFooter business={business} count={propertySummaries().length} /> }
