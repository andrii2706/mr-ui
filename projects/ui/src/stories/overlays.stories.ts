import { Component, inject, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { UiAlertComponent } from '../lib/components/alert.component';
import { UiButtonComponent } from '../lib/components/button.component';
import { UiConfirmHostComponent } from '../lib/components/confirm-host.component';
import { UiModalComponent } from '../lib/components/modal.component';
import { UiToastHostComponent } from '../lib/components/toast-host.component';
import { UiConfirmService } from '../lib/services/confirm.service';
import { UiToastService } from '../lib/services/toast.service';

/** The page of an application: asks with UiConfirmService, tells with UiToastService. */
@Component({
  selector: 'sb-overlays-demo',
  imports: [UiButtonComponent, UiConfirmHostComponent, UiToastHostComponent],
  template: `
    <ui-toast-host />
    <ui-confirm-host />
    <div class="flex flex-wrap gap-3">
      <ui-button variant="danger" (click)="ask()">Видалити колонку…</ui-button>
      <ui-button (click)="unsaved()">Піти зі сторінки зі змінами</ui-button>
      <ui-button
        (click)="
          toast.success('Рахунок № ОП-2026-00002 виставлено', {
            action: { label: 'Відкрити', run: noop },
          })
        "
      >
        Снекбар: готово
      </ui-button>
      <ui-button (click)="toast.warning('Строк оплати — завтра')">Снекбар: увага</ui-button>
      <ui-button (click)="toast.error('Не збережено: немає з’єднання')">Снекбар: помилка</ui-button>
      <ui-button (click)="toast.undoable('Задачу переміщено в «Завершено»', noop)"
        >З «Скасувати»</ui-button
      >
    </div>
    <p class="mt-3 text-sm text-muted" aria-live="polite">Відповідь: {{ answer() }}</p>
  `,
})
class OverlaysDemo {
  protected readonly toast = inject(UiToastService);
  private readonly confirm = inject(UiConfirmService);
  protected readonly answer = signal('—');
  protected readonly noop = () => undefined;

  protected async ask() {
    const yes = await this.confirm.confirm({
      title: 'Видалити колонку «Перевірка»?',
      text: 'Задачі з неї перейдуть у сусідню колонку.',
      confirmLabel: 'Видалити колонку',
      tone: 'danger',
    });
    this.answer.set(yes ? 'видалити' : 'скасовано');
  }

  protected async unsaved() {
    this.answer.set(
      await this.confirm.unsaved({ text: 'Зміни в картці працівника не збережено.' }),
    );
  }
}

const meta: Meta = {
  title: 'Вікна й повідомлення/Огляд',
  id: 'overlays',
  decorators: [
    moduleMetadata({
      imports: [OverlaysDemo, UiModalComponent, UiButtonComponent, UiAlertComponent],
    }),
  ],
};
export default meta;

export const ConfirmAndToasts: StoryObj = {
  name: 'Питання й снекбари',
  render: () => ({ template: `<sb-overlays-demo />` }),
};

export const Modal: StoryObj<UiModalComponent> = {
  name: 'Вікно',
  args: { heading: 'Нова колонка', tone: 'brand', icon: 'info', wide: false, bodyClass: '' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['brand', 'warning', 'danger'] },
    icon: {
      control: 'select',
      options: [null, 'info', 'alert', 'trash', 'send', 'lock', 'user', 'building'],
    },
  },
  render: (args) => ({
    props: { ...args, open: signal(false) },
    template: `
      <ui-button variant="primary" (click)="open.set(true)">Відкрити вікно</ui-button>
      <ui-modal [open]="open()" [heading]="heading" [tone]="tone" [icon]="icon" [wide]="wide" [bodyClass]="bodyClass" (closed)="open.set(false)">
        <p modal-lead class="mt-1.5 text-sm text-muted">Колонка з’явиться праворуч на дошці.</p>
        <div>
          <label class="label" for="sb-col">Назва</label>
          <input id="sb-col" class="input" value="Перевірка" />
        </div>
        <div modal-footer>
          <ui-button (click)="open.set(false)">Скасувати</ui-button>
          <ui-button variant="primary" (click)="open.set(false)">Додати колонку</ui-button>
        </div>
      </ui-modal>`,
  }),
};

export const FormAlert: StoryObj<UiAlertComponent> = {
  name: 'Повідомлення форми',
  render: () => ({
    template: `
      <div class="flex max-w-[560px] flex-col gap-3">
        <ui-alert heading="Не збережено">Пароль має бути без частини email.</ui-alert>
        <ui-alert tone="warning">Постачальник ще не заповнив реквізити для рахунків.</ui-alert>
      </div>`,
  }),
};
