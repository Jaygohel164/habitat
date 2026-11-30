import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, waitFor } from 'storybook/test'

import { properties } from '@/content/properties'
import { draftProperty } from '@/content/properties/template'
import type { Property } from '@/content/model'
import { propertySummaries, type PropertySummary } from '@/lib/content'
import { PropertyExplorer } from './property-explorer'
import { PropertyShowcase } from './property-showcase'

function explorer(list: Property[], summaries: PropertySummary[]) {
  return (
    <PropertyExplorer
      summaries={summaries}
      showcases={list.map((p, i) => ({
        slug: p.slug,
        node: <PropertyShowcase property={p} number={i + 1} total={list.length} others={summaries.filter((s) => s.slug !== p.slug)} />,
      }))}
    />
  )
}

/** SAMPLE second PG (layout test only, not real data) so switching between two PGs can be tested. */
const sample2: Property = { ...draftProperty(2), address: { line: 'Sample street', area: 'Sample area', city: 'Vadodara', pincode: null } }
const withSample = [properties[0], sample2, ...properties.slice(2)]
const sampleSummaries = propertySummaries().map((s) => (s.slug === 'pg-2' ? { ...s, area: 'Sample area', openable: true } : s))

const meta = {
  title: 'Site/PropertyExplorer',
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="bg-secondary p-4 md:p-10"><Story /></div>],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

/** Live data: PG 1 has address + photos (openable); PGs 2–5 are coming soon. */
export const LiveData: Story = {
  render: () => explorer(properties, propertySummaries()),
  play: async ({ canvas, userEvent, canvasElement }) => {
    const explore = canvas.getByRole('link', { name: /explore details/i })
    await expect(canvas.getAllByRole('link', { name: /explore details/i })).toHaveLength(1)
    await expect(explore).toHaveAttribute('aria-expanded', 'false')
    // open PG 1
    await userEvent.click(explore)
    const showcase = canvasElement.ownerDocument.getElementById('pg-1')!
    await waitFor(() => expect(showcase).toBeVisible())
    await expect(canvasElement.ownerDocument.getElementById('pg-1-title')).toHaveTextContent('Race Course')
    await expect(canvas.getAllByText(/B-25, Ashok Society/).length).toBeGreaterThan(0)
    // its own gallery: 7 photos, filterable by category
    await expect(canvas.getByRole('button', { name: /All \(7\)/ })).toBeInTheDocument()
    // close
    await userEvent.click(canvas.getAllByRole('link', { name: /close details/i })[0])
    await waitFor(() => expect(showcase).not.toBeVisible())
  },
}

/** Only one PG open at a time: opening PG 2 closes PG 1. */
export const SwitchBetweenPGs: Story = {
  render: () => explorer(withSample, sampleSummaries),
  play: async ({ userEvent, canvasElement }) => {
    const doc = canvasElement.ownerDocument
    const btn = (slug: string) => doc.querySelector<HTMLElement>(`[data-row-for="${slug}"] [data-open-pg]`)!
    await userEvent.click(btn('pg-1'))
    await waitFor(() => expect(doc.getElementById('pg-1')).toBeVisible())
    await userEvent.click(btn('pg-2'))
    await expect(btn('pg-2')).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(doc.getElementById('pg-2')).toBeVisible())
    await expect(doc.getElementById('pg-1')).not.toBeVisible()
    // Esc closes when focus is inside the open PG
    doc.getElementById('pg-2-title')!.focus()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(doc.getElementById('pg-2')).not.toBeVisible())
  },
}
