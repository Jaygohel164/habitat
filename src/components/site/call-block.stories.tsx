import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { CallBlock, formatPhone } from './call-block'

const meta = {
  title: 'Site/CallBlock',
  component: CallBlock,
  args: { phone: null, hours: null },
} satisfies Meta<typeof CallBlock>
export default meta
type Story = StoryObj<typeof meta>

export const AwaitingNumber: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Phone number for visits/)).toBeInTheDocument()
  },
}

/** Sample number (not the owner's) */
export const WithNumber: Story = {
  args: { phone: '+910000012345', hours: '9 am to 8 pm', subject: 'Race Course' },
  play: async ({ canvas }) => {
    await expect(formatPhone('+910000012345')).toBe('+91 00000 12345')
    await expect(canvas.getByRole('link', { name: /call to book a visit to race course/i })).toHaveAttribute('href', 'tel:+910000012345')
  },
}
