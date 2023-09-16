import type {Preview} from "@storybook/react";
import "../src/app/globals.css";
import {INITIAL_VIEWPORTS} from '@storybook/addon-viewport';
import INITIAL_BACKGROUND from "@storybook/addon-backgrounds";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "light",
      values: [
        {
          name: "light",
          value: "#fff",
        },
        {
          name: "dark",
          value: "#333",
        },
        {
          name: "sky",
          value: "#42c2f5",
        },
      ],
    },
    viewport: {
      defaultViewport: "nexus6p",
      viewports: {
        ...INITIAL_VIEWPORTS,
        desktop: {
          name: "Desktop 720P",
          styles: {
            width: "1366px",
            height: "700px",
          },
        },
      },
    },
    actions: {argTypesRegex: "^on[A-Z].*"},
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
