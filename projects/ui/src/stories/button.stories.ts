import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { UiButtonComponent } from '../lib/components/button.component';
import { UiButtonLinkDirective } from '../lib/directives/button-link.directive';

type Args = UiButtonComponent & { text: string };

const meta: Meta<Args> = {
  title: 'Кнопки/Кнопка',
  id: 'buttons-button',
  component: UiButtonComponent,
  decorators: [moduleMetadata({ imports: [UiButtonComponent, UiButtonLinkDirective] })],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger', 'link', 'link-muted', 'link-danger'],
    },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
    icon: {
      control: 'select',
      options: [null, 'plus', 'download', 'trash', 'edit', 'send', 'check'],
    },
  },
  args: {
    text: 'Зберегти',
    variant: 'primary',
    size: 'md',
    disabled: false,
    busy: false,
    icon: null,
  },
  render: (args) => ({
    props: args,
    template: `<ui-button [variant]="variant" [size]="size" [type]="type" [disabled]="disabled" [busy]="busy"
      [icon]="icon" [block]="block">{{ text }}</ui-button>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Primary: Story = {
  name: 'Головна',
};
export const Secondary: Story = {
  name: 'Друга',
  args: { variant: 'secondary', text: 'Налаштування' },
};
export const Ghost: Story = {
  name: 'Тиха',
  args: { variant: 'ghost', icon: 'plus', text: 'Створити задачу' },
};
export const Danger: Story = {
  name: 'Видалення',
  args: { variant: 'danger', icon: 'trash', text: 'Видалити колонку' },
};
export const Link: Story = {
  name: 'Посилання',
  args: { variant: 'link', text: 'Додати опис' },
};
export const Small: Story = {
  name: 'Мала',
  args: { size: 'sm', variant: 'secondary', icon: 'download', text: 'Завантажити' },
};
export const Busy: Story = {
  name: 'В роботі',
  args: { busy: true, disabled: true, text: 'Зберігаю…' },
};
export const Disabled: Story = {
  name: 'Недоступна',
  args: { disabled: true },
};

export const All: Story = {
  name: 'Усі',
  render: () => ({
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <ui-button variant="primary" icon="plus">Створити</ui-button>
        <ui-button>Налаштування</ui-button>
        <ui-button variant="ghost" icon="plus">Створити задачу</ui-button>
        <ui-button variant="danger" icon="trash">Видалити колонку</ui-button>
        <ui-button variant="primary" size="sm">Мала</ui-button>
        <a uiButton="secondary" size="sm" href="#">Посилання-кнопка</a>
        <ui-button variant="link">Додати опис</ui-button>
        <ui-button variant="link-muted">Спершу нові</ui-button>
        <ui-button variant="link-danger">Видалити</ui-button>
      </div>`,
  }),
};
