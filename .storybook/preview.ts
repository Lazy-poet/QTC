import type { Preview } from "@storybook/react";
import "@qtc-repo/ui/styles/globals.css";
import { withProvidersDecorator, withThemeDecorator } from "./decorators";

import {
  INITIAL_VIEWPORTS,
  MINIMAL_VIEWPORTS,
} from "@storybook/addon-viewport";

const customViewports = {
  mac: {
    name: "Mac",
    styles: {
      width: "1920px",
      height: "1080px",
    },
  },
  windows: {
    name: "Windows",
    styles: {
      width: "1366px",
      height: "768px",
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
    viewport: {
      viewports: {
        ...customViewports,
        ...MINIMAL_VIEWPORTS,
        ...INITIAL_VIEWPORTS,
      },
    },
    docs: {
      toc: true,
    },
    nextjs: {
      appDirectory: true,
    },
    options: {
      storySort: {
        method: "alphabetical",
        includeNames: true
      },
    }
  },
};

export const decorators = [withProvidersDecorator, withThemeDecorator];

export default preview;
