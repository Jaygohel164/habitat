import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn } from 'storybook/test'

import { Button } from './button'

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Book a visit', onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: ['default', 'outline', 'secondary', 'ghost', 'link', 'destructive'] },
    size: { control: 'select', options: ['default', 'sm', 'lg', 'xs'] },
  },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Book a visit' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}
export const Outline: Story = { args: { variant: 'outline', children: 'See rooms & prices' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled()
  },
}
