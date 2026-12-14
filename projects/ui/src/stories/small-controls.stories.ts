import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { UiChipComponent } from '../lib/components/chip.component';
import { UiIconButtonComponent } from '../lib/components/icon-button.component';
import { UiMenuComponent } from '../lib/components/menu.component';
import type { MenuAction } from '../lib/interfaces/menu.interface';

const meta: Meta = {
  title: 'Кнопки/Фільтри, іконки, меню',
  id: 'buttons-controls',
  decorators: [
    moduleMetadata({ imports: [UiChipComponent, UiIconButtonComponent, UiMenuComponent] }),
  ],
};
export default meta;

export const Chips: StoryObj = {
  name: 'Фільтри',
  render: () => ({
    props: { on: new Set(['Проблеми']) },
    template: `
      <div class="flex flex-wrap gap-2">
        @for (f of ['Лише мої', 'Проблеми', 'Строк цього тижня', 'Без виконавця']; track f) {
          <ui-chip [pressed]="on.has(f)" (click)="on.has(f) ? on.delete(f) : on.add(f)">{{ f }}</ui-chip>
        }
        <ui-chip size="sm" [pressed]="null">мітка-підказка</ui-chip>
      </div>`,
  }),
};

export const IconButtons: StoryObj<UiIconButtonComponent> = {
  name: 'Кнопки-іконки',
  render: () => ({
    template: `
      <div class="flex items-center gap-2">
        <ui-icon-button icon="edit" label="Змінити" />
        <ui-icon-button icon="copy" label="Копіювати" size="sm" />
        <ui-icon-button icon="trash" label="Видалити" tone="danger" />
        <ui-icon-button icon="x" label="Закрити" size="lg" />
        <ui-icon-button label="Більше">+</ui-icon-button>
      </div>`,
  }),
};

const actions: MenuAction[] = [
  { label: 'Відкрити картку', icon: 'user', run: () => undefined },
  { label: 'Завантажити PDF', icon: 'download', run: () => undefined },
  { label: 'Надіслати лист', icon: 'send', disabled: true, hint: 'Немає email' },
  { label: 'Видалити', icon: 'trash', danger: true, run: () => undefined },
];

export const Menu: StoryObj<UiMenuComponent> = {
  name: 'Меню «⋯»',
  render: () => ({
    props: { actions },
    template: `<div class="flex justify-end pr-24 pb-64"><ui-menu [actions]="actions" label="Дії: Олена Вигадана" /></div>`,
  }),
};

const documents: MenuAction[] = [
  { label: 'Наказ про прийняття', group: 'При прийнятті', run: () => undefined },
  { label: 'Трудовий договір', group: 'При прийнятті', run: () => undefined },
  { label: 'Наказ про відпустку', group: 'Під час роботи', run: () => undefined },
  { label: 'Довідка з місця роботи', group: 'Під час роботи', run: () => undefined },
  { label: 'Наказ про звільнення', group: 'Звільнення', run: () => undefined },
  { label: 'Згода на обробку даних', group: 'Конфіденційність', run: () => undefined },
];

export const MenuWithText: StoryObj<UiMenuComponent> = {
  name: 'Меню з кнопки зі словами, групи',
  args: { text: 'Сформувати документ', icon: 'file', variant: 'secondary', small: false },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] } },
  render: (args) => ({
    props: { ...args, documents },
    template: `<div class="pb-96"><ui-menu [actions]="documents" [text]="text" [icon]="icon" [variant]="variant" [small]="small" /></div>`,
  }),
};

const rowActions: MenuAction[] = [
  { label: 'Відкрити картку', icon: 'user', link: '/employees/7' },
  {
    label: 'Оформити відпустку',
    icon: 'calendar',
    link: '/employees/7',
    queryParams: { tab: 'vacations' },
  },
  {
    label: 'Сформувати документ',
    icon: 'file',
    children: [
      ...documents.slice(2, 4).map(({ group: _, ...a }) => a),
      { label: 'Інший документ…', run: () => undefined },
    ],
  },
  { label: 'Звільнити', icon: 'trash', danger: true, run: () => undefined },
];

export const MenuWithSubmenu: StoryObj<UiMenuComponent> = {
  name: 'Меню «⋯» з підменю',
  render: () => ({
    props: { rowActions },
    template: `<div class="flex justify-end pr-24 pb-64"><ui-menu [actions]="rowActions" label="Дії: Олена Вигадана" /></div>`,
  }),
};
