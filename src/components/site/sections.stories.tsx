import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { amenities, faqs, nearby, sharingTypes } from '@/content/site'
import { FaqList, IncludedList, PriceTable, WalkTo } from './sections'

const meta = {
  title: 'Site/Sections',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="p-6 md:p-10"><Story /></div>],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

/** Real state today: client has not supplied prices yet. */
export const PriceTableAwaitingClient: Story = {
  render: () => <PriceTable rows={sharingTypes} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('₹ to confirm')).toHaveLength(sharingTypes.length * 2)
  },
}

/** Layout sample only: these are NOT the client's prices. */
export const PriceTableFilled: Story = {
  render: () => (
    <PriceTable
      rows={[
        { ...sharingTypes[0], rentPerMonth: 12000, deposit: 12000, availability: 'few-left' },
        { ...sharingTypes[1], rentPerMonth: 9000, deposit: 9000, availability: 'available' },
        { ...sharingTypes[2], rentPerMonth: 7500, deposit: 7500, availability: 'full' },
      ]}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Full: join waitlist')).toBeVisible()
    await expect(canvas.getByRole('table', { name: /monthly rent and deposit/i })).toBeInTheDocument()
  },
}

export const IncludedAwaitingClient: Story = { render: () => <IncludedList items={amenities} /> }

export const IncludedSplit: Story = {
  render: () => (
    <IncludedList items={amenities.map((a, i) => ({ ...a, included: i % 3 === 0 ? false : i % 3 === 1 ? true : null }))} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Included in rent' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Available at extra cost' })).toBeVisible()
  },
}

export const WalkToAwaitingClient: Story = { render: () => <WalkTo places={nearby} /> }

export const Faq: Story = {
  render: () => <FaqList items={faqs} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: faqs[0].question })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
}
