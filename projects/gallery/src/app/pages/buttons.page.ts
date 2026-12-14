import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  UiButtonComponent,
  UiButtonLinkDirective,
  UiChipComponent,
  UiIconButtonComponent,
  UiMenuComponent,
  type MenuAction,
} from '@mr/ui';

/** Buttons, links that look like buttons, filters, icon buttons and the «⋯» menu. */
@Component({
  selector: 'app-buttons-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    UiButtonComponent,
    UiButtonLinkDirective,
    UiChipComponent,
    UiIconButtonComponent,
    UiMenuComponent,
  ],
  template: `
    <h1 class="text-[26px] font-semibold">Кнопки й меню</h1>
    <p class="mt-1 mb-6 max-w-[720px] text-muted">
      <code>&lt;ui-button&gt;</code> — справжня кнопка всередині: форми, Enter і Space, екранні
      читачі. Посилання, що виглядає як кнопка, — <code>&lt;a uiButton&gt;</code>.
    </p>

    <section class="card mb-5 p-5" aria-labelledby="b-variants">
      <h2 id="b-variants" class="mb-3 text-base font-semibold">Вигляд</h2>
      <div class="flex flex-wrap items-center gap-3">
        <ui-button variant="primary" icon="plus">Створити</ui-button>
        <ui-button>Налаштування</ui-button>
        <ui-button variant="ghost" icon="plus">Створити задачу</ui-button>
        <ui-button variant="danger" icon="trash">Видалити колонку</ui-button>
        <ui-button variant="primary" [busy]="busy()" [disabled]="busy()" (click)="work()">
          {{ busy() ? 'Зберігаю…' : 'Зберегти' }}
        </ui-button>
        <ui-button variant="primary" [disabled]="true">Недоступно</ui-button>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <ui-button variant="primary" size="sm">Мала</ui-button>
        <ui-button size="sm" icon="download">Завантажити</ui-button>
        <ui-button variant="ghost" size="sm">Скасувати</ui-button>
        <a uiButton="secondary" size="sm" href="#">Посилання-кнопка</a>
      </div>
      <p class="mt-4 text-sm">
        У тексті:
        <ui-button variant="link">Додати опис</ui-button> ·
        <ui-button variant="link-muted">Спершу нові</ui-button> ·
        <ui-button variant="link-danger">Видалити</ui-button>
      </p>
    </section>

    <section class="card mb-5 p-5" aria-labelledby="b-chips">
      <h2 id="b-chips" class="mb-3 text-base font-semibold">Фільтри й кнопки-іконки</h2>
      <div class="flex flex-wrap items-center gap-2">
        @for (f of filters; track f) {
          <ui-chip [pressed]="on().has(f)" (click)="toggle(f)">{{ f }}</ui-chip>
        }
        <ui-chip size="sm" [pressed]="null">мітка-підказка</ui-chip>
      </div>
      <div class="mt-4 flex items-center gap-2">
        <ui-icon-button icon="edit" label="Змінити" />
        <ui-icon-button icon="copy" label="Копіювати" size="sm" />
        <ui-icon-button icon="trash" label="Видалити" tone="danger" />
        <ui-icon-button label="Більше">+</ui-icon-button>
        <ui-menu [actions]="actions" label="Дії: Олена Вигадана" />
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-2">
        <ui-menu [actions]="documents" text="Сформувати документ" icon="file" />
        <ui-menu [actions]="rowActions" label="Дії: Тарас Приклад" />
      </div>
    </section>
  `,
})
export class ButtonsPage {
  protected readonly busy = signal(false);
  protected readonly filters = ['Лише мої', 'Проблеми', 'Строк цього тижня', 'Без виконавця'];
  protected readonly on = signal(new Set(['Проблеми']));
  protected readonly actions: MenuAction[] = [
    { label: 'Відкрити картку', icon: 'user', run: () => undefined },
    { label: 'Завантажити PDF', icon: 'download', run: () => undefined },
    { label: 'Видалити', icon: 'trash', danger: true, run: () => undefined },
  ];
  /** Groups under headers: a labelled button opens them. */
  protected readonly documents: MenuAction[] = [
    { label: 'Наказ про прийняття', group: 'При прийнятті', run: () => undefined },
    { label: 'Трудовий договір', group: 'При прийнятті', run: () => undefined },
    { label: 'Наказ про відпустку', group: 'Під час роботи', run: () => undefined },
    { label: 'Довідка з місця роботи', group: 'Під час роботи', run: () => undefined },
    { label: 'Наказ про звільнення', group: 'Звільнення', run: () => undefined },
  ];
  /** A submenu in a row menu, and a page with query params. */
  protected readonly rowActions: MenuAction[] = [
    { label: 'Відкрити картку', icon: 'user', link: '/buttons' },
    {
      label: 'Оформити відпустку',
      icon: 'calendar',
      link: '/buttons',
      queryParams: { tab: 'vacations' },
    },
    {
      label: 'Сформувати документ',
      icon: 'file',
      children: this.documents.slice(0, 4).map(({ group: _, ...a }) => a),
    },
  ];

  protected work() {
    this.busy.set(true);
    setTimeout(() => this.busy.set(false), 1500);
  }

  protected toggle(f: string) {
    this.on.update((s) => {
      const next = new Set(s);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });
  }
}
