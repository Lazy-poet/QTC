import { ValueProviderWrapper } from '../apps/qtc-new/contexts/ValueContext'
import { Decorator } from '@storybook/react'
import { font, PageProps } from '@qtc-repo/common/constants'
import { withThemeByClassName } from '@storybook/addon-themes'
import { ClerkProvider } from '@clerk/nextjs'

export const withProvidersDecorator: Decorator = (Story, context) => {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  console.log('publishable key', publishableKey)
  return (
    <ClerkProvider afterSignOutUrl={'/?signout=true'} publishableKey={publishableKey}>
      <ValueProviderWrapper props={{} as PageProps}>
        <div
          className={`bg-white dark:bg-gray-900`}
          style={{
            height: 'fit-content',
            width: '100%',
            padding: '16px',
            margin: 'auto',
            position: 'relative',
            transform: 'scale(1)',
          }}
        >
          <style jsx global>{`
            html {
              font-family: ${font.style.fontFamily};
            }
          `}</style>
          <Story {...context} />
        </div>
      </ValueProviderWrapper>
    </ClerkProvider>
  )
}

export const withThemeDecorator: Decorator = withThemeByClassName({
  themes: {
    light: 'light',
    dark: 'dark',
  },
  defaultTheme: 'light',
})
export const withMaxWidthDecorator: Decorator = (Story, context) => {
  return (
    <div
      style={{
        maxWidth: 600,
        margin: 'auto',
      }}
    >
      <Story {...context} />
    </div>
  )
}
