import React from "react"
import {ValueProvider} from "../apps/qtc-new/contexts/ValueContext"
import {LocalizationProvider} from "@mui/x-date-pickers"
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs"
import {Decorator} from "@storybook/react"
import {font} from "@qtc-repo/common/constants"
import {withThemeByClassName} from "@storybook/addon-themes"

export const withProvidersDecorator: Decorator = (Story, context) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <ValueProvider>
          <div
              className={`bg-white dark:bg-gray-900`}
              style={{
                  height: "fit-content",
                  width: "100%",
                  padding: '16px',
                  margin: "auto",
                  position: "relative",
                  transform: "scale(1)",
              }}
          >
              <style jsx global>{`
                  html {
                      font-family: ${font.style.fontFamily};
                  }
              `}</style>
              <Story {...context} />
          </div>
      </ValueProvider>
    </LocalizationProvider>
  )
}

export const withThemeDecorator: Decorator = withThemeByClassName({
  themes: {
    light: "light",
    dark: "dark",
  },
  defaultTheme: "light",
})
export const withMaxWidthDecorator: Decorator = (Story, context) => {
  return (
    <div
      style={{
        maxWidth: 600,
        margin: "auto",
      }}
    >
      <Story {...context} />
    </div>
  )
}
