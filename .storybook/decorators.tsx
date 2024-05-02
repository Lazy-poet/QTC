import React from "react";
import ThemeSwitcher from "@qtc-repo/ui/components/themeSwitcher";
import { useState } from "@storybook/preview-api";
import { ValueProvider } from "../apps/qtc-new/contexts/ValueContext";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Decorator } from "@storybook/react";
import { font } from "@qtc-repo/common/constants";

export const withThemeDecorator: Decorator = (Story, context) => {
  const [theme, setTheme] = useState("light");
  const onClick = () => {
    if (theme === "light") setTheme("dark");
    else setTheme("light");
  };
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <ValueProvider>
        <div
          className={`${theme} ${font.className} font-sans`}
          style={{
            height: "fit-content",
            padding: 20,
            background: theme === "dark" ? "#111827" : "white",
            margin: "auto",
            position: "relative",
          }}
        >
          <div style={{ position: "absolute", top: 5, left: 5 }}>
            <ThemeSwitcher onClick={onClick} isDark={theme === "dark"} />
          </div>
          <div style={{ marginTop: 30 }}>
            <Story {...context} />
          </div>
        </div>
      </ValueProvider>
    </LocalizationProvider>
  );
};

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
