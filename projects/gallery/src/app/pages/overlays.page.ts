import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  UiAlertComponent,
  UiButtonComponent,
  UiConfirmService,
  UiModalComponent,
  UiToastService,
} from '@mr/ui';

/** Windows, questions, snackbars and the messages of a form. */
@Component({
  selector: 'app-overlays-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiButtonComponent, UiModalComponent, UiAlertComponent],
  template: `
    <h1 class="text-[26px] font-semibold">Вікна й повідомлення</h1>
    <p class="mt-1 mb-6 max-w-[720px] text-muted">
      <code>&lt;ui-confirm-host /&gt;</code> і <code>&lt;ui-toast-host /&gt;</code> стоять один раз
      у корені застосунку; сторінки кличуть <code>UiConfirmService</code> і
      <code>UiToastService</code>.
    </p>
    <section class="card mb-5 p-5">
      <div class="flex flex-wrap gap-3">
        <ui-button (click)="open.set(true)">Відкрити вікно</ui-button>
        <ui-button variant="danger" (click)="ask()">Видалити…</ui-button>
        <ui-button
          (click)="
            toast.success('Рахунок № ОП-2026-00002 виставлено', {
              action: { label: 'Відкрити', run: noop },
            })
          "
        >
          Снекбар: готово
        </ui-button>
        <ui-button (click)="toast.error('Не збережено: немає з’єднання')"
          >Снекбар: помилка</ui-button
        >
        <ui-button (click)="toast.undoable('Задачу переміщено в «Завершено»', noop)"
          >З «Скасувати»</ui-button
        >
      </div>
      <p class="mt-3 text-sm text-muted" aria-live="polite">Відповідь: {{ answer() }}</p>
    </section>
    <div class="flex max-w-[560px] flex-col gap-3">
      <ui-alert heading="Не збережено">Пароль має бути без частини email.</ui-alert>
      <ui-alert tone="warning">Постачальник ще не заповнив реквізити для рахунків.</ui-alert>
    </div>

    <ui-modal [open]="open()" heading="Нова колонка" icon="info" (closed)="open.set(false)">
      <p modal-lead class="mt-1.5 text-sm text-muted">Колонка з’явиться праворуч на дошці.</p>
      <div class="pt-4">
        <label class="label" for="g-col">Назва</label>
        <input id="g-col" class="input" value="Перевірка" />
      </div>
      <div modal-footer>
        <ui-button (click)="open.set(false)">Скасувати</ui-button>
        <ui-button variant="primary" (click)="open.set(false)">Додати колонку</ui-button>
      </div>
    </ui-modal>
  `,
})
export class OverlaysPage {
  protected readonly toast = inject(UiToastService);
  private readonly confirm = inject(UiConfirmService);
  protected readonly open = signal(false);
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
}
