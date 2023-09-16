import type {Preview} from "@storybook/react";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    layout: 'centered',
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
