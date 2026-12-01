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
