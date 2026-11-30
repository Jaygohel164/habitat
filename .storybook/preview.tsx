import type { Preview } from '@storybook/nextjs-vite'

import '../src/app/globals.css'
import { TooltipProvider } from '../src/components/ui/tooltip'
import { headingFont, sansFont } from '../src/lib/fonts'

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className={`${headingFont.variable} ${sansFont.variable} bg-background font-sans text-foreground antialiased`}>
        <TooltipProvider>
          <Story />
        </TooltipProvider>
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // Fail the test run on accessibility violations.
      test: 'error',
    },
  },
}

export default preview
