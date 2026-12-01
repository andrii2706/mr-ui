import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { applicationConfig, type Preview } from '@storybook/angular';
import { setCompodocJson } from '@storybook/addon-docs/angular';
import docJson from '../documentation.json';

/** The descriptions of inputs and outputs — from the comments in the code (compodoc). */
setCompodocJson(docJson);

/**
 * Every story inside the theme of a module (the toolbar «Модуль») in light or dark (the toolbar «Режим»), with a router
 * for the components that link, and without zone.js — as the applications run.
 */
const preview: Preview = {
  decorators: [
    applicationConfig({
      providers: [provideZonelessChangeDetection(), provideRouter([], withHashLocation())],
    }),
    (story, context) => {
      const root = document.documentElement;
      root.lang = 'uk';
      root.dataset['theme'] = context.globals['module'] ?? 'projects';
      root.dataset['mode'] = context.globals['mode'] ?? 'light';
      return story();
    },
  ],
  globalTypes: {
    module: {
      description: 'Тема модуля',
      toolbar: {
        title: 'Модуль',
        icon: 'paintbrush',
        items: [
          { value: 'projects', title: 'Керування проєктами (Аврора)' },
          { value: 'portal', title: 'Портал (Аврора)' },
          { value: 'kadry', title: 'Облік працівників (Строгий)' },
          { value: 'oblik', title: 'Військовий облік (Строгий)' },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: 'Світла чи темна тема',
      toolbar: {
        title: 'Режим',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Світла' },
          { value: 'dark', title: 'Темна' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { module: 'projects', mode: 'light' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    a11y: { test: 'error' },
    docs: { toc: true },
  },
  tags: ['autodocs'],
};

export default preview;
