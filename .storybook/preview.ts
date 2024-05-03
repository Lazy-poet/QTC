import type { Preview } from "@storybook/react";
import "../packages/ui/dist/index.css";
import "../apps/qtc-new/styles/index.css";
import { withThemeDecorator } from "./decorators";
import {
  INITIAL_VIEWPORTS,
  MINIMAL_VIEWPORTS,
} from "@storybook/addon-viewport";

const viewports = {};

const MY_VIEWPORTS = {
  smallMobile: {
    name: "Small Mobile",
    styles: {
      width: "320px",
      height: "568px",
    },
  },
  largeMobile: {
    name: "Large Mobile",
    styles: {
      width: "414px",
      height: "896px",
    },
  },
  tablet: {
    name: "Tablet",
    styles: {
      width: "768px",
      height: "1024px",
    },
  },

  desktop: {
    name: "Desktop",
    styles: {
      width: "1366px",
      height: "768px",
    },
  },
};

const customViewports = {
  kindleFire2: {
    name: "Kindle Fire 2",
    styles: {
      width: "600px",
      height: "963px",
    },
  },
  kindleFireHD: {
    name: "Kindle Fire HD",
    styles: {
      width: "533px",
      height: "801px",
    },
  },
};
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: { viewports: MY_VIEWPORTS },
    docs: {
      toc: true,
    },
  },
};

export const decorators = [withThemeDecorator];

export default preview;
