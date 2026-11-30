import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'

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
  render: () => <SiteHeader />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  },
}

export const HeaderMobileMenu: Story = {
  render: () => <SiteHeader />,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }))
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog')
    await expect(within(dialog).getByRole('navigation', { name: 'Mobile' })).toBeVisible()
  },
}

/** Call / WhatsApp stay disabled until the client's numbers are set in env. */
export const MobileBar: Story = {
  render: () => <MobileActionBar />,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}

export const Footer: Story = { render: () => <SiteFooter /> }
