import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Badge } from './badge'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Available' },
} satisfies Meta<typeof Badge>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const FewLeft: Story = { args: { variant: 'secondary', children: 'Few beds left' } }
export const Full: Story = { args: { variant: 'outline', children: 'Full: join waitlist' } }
