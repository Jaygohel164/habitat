import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { faqs } from '@/content/business'
import type { Property } from '@/content/model'
import { properties } from '@/content/properties'
import { DayHere, Facilities, FaqList, LocationBlock, LocationGrid, PriceTable, WhyUs } from './sections'

const draft = properties[0]

/** Layout sample only: NOT Dwarkesh PG's real data. */
const sample: Property = {
  ...draft,
  name: 'Sample location',
  draft: false,
  gender: 'boys',
  address: { ...draft.address, area: 'Sample area', line: 'Sample street, Sample area' },
  roomTypes: draft.roomTypes.map((r, i) => ({ ...r, rentPerMonth: [12000, 9000, 7500][i], deposit: [12000, 9000, 7500][i], availability: (['few-left', 'available', 'full'] as const)[i], bedsAvailable: [2, 4, 0][i], ac: i < 2, bathroom: i === 0 ? 'attached' : 'shared' })),
  amenities: draft.amenities.map((a, i) => ({ ...a, included: i % 3 === 0 ? false : i % 3 === 1 ? true : null })),
  schedule: [
    { time: '8:00', label: 'Sample breakfast' },
    { time: '1:00', label: 'Sample lunch' },
    { time: '8:30', label: 'Sample dinner' },
    { time: '10:30', label: 'Sample gate time' },
  ],
  landmarks: [{ name: 'Sample college', kind: 'college', minutes: 8, mode: 'walk' }],
}

const meta = {
  title: 'Site/Sections',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="p-6 md:p-10"><Story /></div>],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const PriceTableAwaitingOwner: Story = {
  render: () => <PriceTable rows={draft.roomTypes} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('₹ to confirm')).toHaveLength(draft.roomTypes.length * 2)
  },
}

export const PriceTableFilled: Story = {
  render: () => <PriceTable rows={sample.roomTypes} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Full: join waitlist')).toBeVisible()
    await expect(canvas.getByRole('table', { name: /monthly rent and deposit/i })).toBeInTheDocument()
  },
}

export const LocationsOne: Story = {
  render: () => <LocationGrid properties={[draft]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Location 1.*see rooms, prices and photos/i })).toHaveAttribute('href', '/locations/location-1')
  },
}

export const LocationsThree: Story = {
  render: () => <LocationGrid properties={[sample, { ...sample, id: 'b', slug: 'b' }, { ...sample, id: 'c', slug: 'c' }]} />,
}

export const FacilitiesAwaitingOwner: Story = { render: () => <Facilities property={draft} /> }

export const FacilitiesSplit: Story = {
  render: () => <Facilities property={sample} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('Included in rent').length).toBeGreaterThan(0)
    await expect(canvas.getAllByText('At extra cost').length).toBeGreaterThan(0)
  },
}

export const WhyUsWithoutNumbers: Story = {
  render: () => <WhyUs stats={[]} reasons={[null, null, null]} />,
}

export const WhyUsWithNumbers: Story = {
  render: () => <WhyUs stats={[{ id: 'a', label: 'Sample stat', value: 120, suffix: '+' }]} reasons={['Sample reason one', null, null]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Sample stat')).toBeVisible()
  },
}

export const DayHereAwaitingOwner: Story = { render: () => <DayHere schedule={null} /> }
export const DayHereFilled: Story = { render: () => <DayHere schedule={sample.schedule} /> }

export const LocationAwaitingOwner: Story = { render: () => <LocationBlock property={draft} /> }

export const LocationWithDirections: Story = {
  render: () => <LocationBlock property={sample} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /get directions/i })).toHaveAttribute('href', expect.stringContaining('google.com/maps'))
  },
}

export const Faq: Story = {
  render: () => <FaqList items={faqs} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: faqs[0].question })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
}
