import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'

import { EnquiryForm } from './enquiry-form'

const roomTypes = [
  { id: 'single', label: 'Single sharing' },
  { id: 'double', label: 'Double sharing' },
  { id: 'triple', label: 'Triple sharing' },
]

const meta = {
  title: 'Site/EnquiryForm',
  component: EnquiryForm,
  tags: ['autodocs'],
  args: { roomTypes },
  decorators: [(Story) => <div className="max-w-3xl"><Story /></div>],
} satisfies Meta<typeof EnquiryForm>
export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const WithLocationPicker: Story = {
  args: { locations: [{ id: 'location-1', label: 'Location 1' }, { id: 'location-2', label: 'Location 2' }] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Location 2' })).toBeVisible()
  },
}

export const ShowsErrorsOnEmptySubmit: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Request a visit' }))
    await expect(canvas.getByText('Please enter your name.')).toBeVisible()
    await expect(canvas.getByText('Enter a 10-digit Indian mobile number.')).toBeVisible()
    await expect(canvas.getByLabelText('Your name')).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByLabelText('Your name')).toHaveFocus()
  },
}

export const RejectsInvalidPhone: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Your name'), 'Asha')
    await userEvent.type(canvas.getByLabelText('Mobile number'), '12345')
    await userEvent.click(canvas.getByRole('button', { name: 'Request a visit' }))
    await expect(canvas.getByText('Enter a 10-digit Indian mobile number.')).toBeVisible()
    await expect(canvas.queryByText('Please enter your name.')).not.toBeInTheDocument()
  },
}

export const SubmitsValidRequest: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Your name'), 'Asha')
    await userEvent.type(canvas.getByLabelText('Mobile number'), '98765 43210')
    await userEvent.click(canvas.getByRole('button', { name: 'Double sharing' }))
    await userEvent.type(canvas.getByLabelText('Move-in month'), '2027-01')
    await userEvent.click(canvas.getByRole('button', { name: 'Request a visit' }))
    await expect(await canvas.findByRole('status')).toHaveTextContent(/got your request/i)
  },
}
