import type {Preview} from "@storybook/react";
import {withConsole} from '@storybook/addon-console';
import "../src/app/globals.css";
import {INITIAL_VIEWPORTS} from '@storybook/addon-viewport';

const preview: Preview = {
  decorators: [(storyFn, context) => withConsole()(storyFn)(context)],
  parameters: {
    layout: "fullscreen",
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
