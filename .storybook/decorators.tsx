import React from "react"
import { useState } from "@storybook/preview-api"
import { ValueProvider } from "../apps/qtc-new/contexts/ValueContext"
import { LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { Decorator } from "@storybook/react"
import { font } from "@qtc-repo/common/constants"
import { withThemeByClassName } from "@storybook/addon-themes"

export const withProvidersDecorator: Decorator = (Story, context) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <ValueProvider>
        <div
          className={`${font.className} bg-white font-sans dark:bg-gray-900`}
          style={{
            height: "fit-content",
            width: "100%",
            margin: "16px auto",
            position: "relative",
            transform: "scale(1)",
          }}
        >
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
