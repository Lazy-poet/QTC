import React from "react";
import ThemeSwitcher from "@qtc-repo/ui/components/themeSwitcher";
import { useState } from "@storybook/preview-api";
import { ValueProvider } from "../apps/qtc-new/contexts/ValueContext";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Decorator } from "@storybook/react";
import { font } from "@qtc-repo/common/constants";
import { withThemeByClassName } from "@storybook/addon-themes";

export const withProvidersDecorator: Decorator = (Story, context) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <ValueProvider>
        <div
          className={`${font.className} font-sans bg-white dark:bg-gray-900`}
          style={{
            height: "fit-content",
            padding: 20,
            margin: "auto",
            position: "relative",
          }}
        >
          <Story {...context} />
        </div>
      </ValueProvider>
    </LocalizationProvider>
  );
};

export const withThemeDecorator: Decorator = withThemeByClassName({
  themes: {
    light: "light",
    dark: "dark",
  },
  defaultTheme: "light",
});
export const withMaxWidthDecorator: Decorator = (Story, context) => {
  const [theme, setTheme] = useState("light");
  const onClick = () => {
    if (theme === "light") setTheme("dark");
    else setTheme("light");
  };
  return (
    <div
      style={{
        maxWidth: 600,
        margin: "auto",
      }}
    >
      <Story {...context} />
    </div>
  );
};
