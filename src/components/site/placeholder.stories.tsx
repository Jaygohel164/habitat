import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { Photo, Placeholder } from './placeholder'

const meta = {
  title: 'Site/Placeholder',
  component: Placeholder,
  tags: ['autodocs'],
  args: { children: '₹ to confirm' },
} satisfies Meta<typeof Placeholder>
export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {}
export const Block: Story = { args: { inline: false, children: 'Map loads once the address is confirmed.' } }
export const PhotoSlotUntilPhotosArrive: Story = {
  render: () => (
    <div className="relative aspect-[3/2] max-w-md">
      <Photo label="double sharing room" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: /photo to come: double sharing room/i })).toBeVisible()
  },
}
