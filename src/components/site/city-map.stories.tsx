import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { mapLocations, type MapLocation } from '@/lib/content'
import { CityMap } from './city-map'

/**
 * SAMPLE pins only, to preview the interaction: real Vadodara neighbourhoods
 * (coordinates from OpenStreetMap), NOT Dwarkesh PG's actual locations.
 */
const sample: MapLocation[] = [
  ['Alkapuri', 22.31017, 73.17569],
  ['Gotri', 22.31425, 73.13881],
  ['Manjalpur', 22.27587, 73.18793],
  ['Karelibaug', 22.31831, 73.20152],
  ['Fatehgunj', 22.32395, 73.18854],
].map(([area, lat, lng], i) => ({
  slug: `pg-${i + 1}`,
  name: `Sample ${i + 1}`,
  hasName: true,
  area: area as string,
  gender: i % 2 ? 'girls' : 'boys',
  rentFrom: null,
  geo: { lat: lat as number, lng: lng as number },
  directions: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
}))

const meta = {
  title: 'Site/CityMap',
  component: CityMap,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="bg-secondary p-6 md:p-12"><Story /></div>],
} satisfies Meta<typeof CityMap>
export default meta
type Story = StoryObj<typeof meta>

/** Live data: 5 confirmed PGs; Location One (Race Course) has its address and pin, the rest are to come. */
export const LiveData: Story = {
  args: { locations: mapLocations() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Race Course/ })).toBeInTheDocument()
    await expect(canvas.getAllByRole('button', { name: /Location (Two|Three|Four|Five)/ })).toHaveLength(4)
    const pg1 = canvas.getByRole('link', { name: /^Directions to Race Course in Google Maps/ })
    await expect(pg1).toHaveAttribute('href', expect.stringContaining('destination=22.311559,73.164164'))
    await expect(canvas.getAllByText('pin to come')).toHaveLength(4)
  },
}

export const SamplePins: Story = {
  args: { locations: sample },
  play: async ({ canvas, userEvent }) => {
    // Each list row links straight to Google Maps directions
    const rows = canvas.getAllByRole('link', { name: /^Directions to Sample \d in Google Maps/ })
    await expect(rows).toHaveLength(5)
    await expect(rows[2]).toHaveAttribute('href', expect.stringContaining('google.com/maps/dir/?api=1&destination=22.27587,73.18793'))
    await expect(rows[2]).toHaveAttribute('target', '_blank')
    // Choosing a location previews it in the card
    await userEvent.click(canvas.getByRole('button', { name: /Sample 3/ }))
    await expect(canvas.getByRole('link', { name: /see this pg/i })).toHaveAttribute('href', '#pg-3')
  },
}
