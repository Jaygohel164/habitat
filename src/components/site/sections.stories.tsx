import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { amenityCatalogue, faqs } from '@/content/business'
import type { RoomType } from '@/content/model'
import { DayHere, FacilityGrid, FaqList, PriceTable, WhyUs } from './sections'

/** Layout samples only: NOT Dwarkesh PG's real data. */
const sampleRooms: RoomType[] = [
  { id: 'single', label: 'Single sharing', occupants: 1, rentPerMonth: 12000, deposit: 12000, availability: 'few-left', bedsAvailable: 2, ac: true, bathroom: 'attached', furnishing: null, notes: null },
  { id: 'double', label: 'Double sharing', occupants: 2, rentPerMonth: 9000, deposit: 9000, availability: 'available', bedsAvailable: 4, ac: true, bathroom: 'shared', furnishing: null, notes: null },
  { id: 'triple', label: 'Triple sharing', occupants: 3, rentPerMonth: 7500, deposit: 7500, availability: 'full', bedsAvailable: 0, ac: false, bathroom: 'shared', furnishing: null, notes: null },
]

const meta = {
  title: 'Site/Sections',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="p-6 md:p-10"><Story /></div>],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const PriceTableAwaitingOwner: Story = {
  render: () => <PriceTable rows={[]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Room types .* from the owner/)).toBeInTheDocument()
  },
}

export const PriceTableFilled: Story = {
  render: () => <PriceTable rows={sampleRooms} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Full: join waitlist')).toBeVisible()
    await expect(canvas.getByRole('table', { name: /monthly rent and deposit/i })).toBeInTheDocument()
  },
}

export const FacilitiesAwaitingOwner: Story = {
  render: () => <FacilityGrid items={[]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/from the owner/)).toBeInTheDocument()
  },
}

export const FacilitiesSplit: Story = {
  render: () => (
    <FacilityGrid items={amenityCatalogue.slice(0, 6).map((a, i) => ({ ...a, included: i % 3 === 0 ? false : i % 3 === 1 ? true : null }))} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('Included in rent').length).toBeGreaterThan(0)
    await expect(canvas.getAllByText('At extra cost').length).toBeGreaterThan(0)
  },
}

export const WhyUsAwaitingOwner: Story = { render: () => <WhyUs stats={[]} reasons={[null, null, null]} /> }

export const WhyUsWithNumbers: Story = {
  render: () => <WhyUs stats={[{ id: 'a', label: 'PG locations in Vadodara', value: 5 }]} reasons={['Sample reason', null, null]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('PG locations in Vadodara')).toBeVisible()
  },
}

export const DayHereSample: Story = {
  render: () => <DayHere schedule={[{ time: '8:00', label: 'Sample breakfast' }, { time: '1:00', label: 'Sample lunch' }, { time: '8:30', label: 'Sample dinner' }, { time: '10:30', label: 'Sample gate time' }]} />,
}

export const Faq: Story = {
  render: () => <FaqList items={faqs} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: faqs[0].question })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
}
