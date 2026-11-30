import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { PhotoSlot, Placeholder } from './placeholder'

const meta = {
  title: 'Site/Placeholder',
  component: Placeholder,
  tags: ['autodocs'],
  args: { children: '₹ to confirm' },
} satisfies Meta<typeof Placeholder>
export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {}
export const Block: Story = { args: { inline: false, children: 'Map embed goes here once the address is confirmed.' } }
export const Photo: Story = {
  render: () => (
    <div className="max-w-md">
      <PhotoSlot label="double sharing room" ratio="3/2" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: /photo to come: double sharing room/i })).toBeVisible()
  },
}
