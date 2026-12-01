import type { StorybookConfig } from '@storybook/angular';

/** Storybook of @mr/ui: every component with examples, its docs from the code, and the a11y check. */
const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/angular', options: {} },
  docs: { defaultName: 'Документація' },
  core: { disableTelemetry: true },
};

export default config;
