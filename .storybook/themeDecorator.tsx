import React from "react";
import ThemeSwitcher from "../packages/ui/components/themeSwitcher";
import { useState } from "@storybook/preview-api";

export const ThemeDecorator = (Story, context) => {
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
        maxWidth: 600,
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
