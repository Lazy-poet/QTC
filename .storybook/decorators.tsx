import React from "react";
import ThemeSwitcher from "@qtc-repo/ui/components/themeSwitcher";
import { useState } from "@storybook/preview-api";

export const withThemeDecorator = (Story, context) => {
  const [theme, setTheme] = useState("light");
  const onClick = () => {
    if (theme === "light") setTheme("dark");
    else setTheme("light");
  };
  return (
    <div
      className={theme}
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
  );
};

export const withMaxWidthDecorator = (Story, context) => {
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
