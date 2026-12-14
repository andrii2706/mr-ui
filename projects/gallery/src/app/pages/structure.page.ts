import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  UiAvatarComponent,
  UiBadgeComponent,
  UiBreadcrumbsComponent,
  UiButtonComponent,
  UiNavItemComponent,
  UiPageHeaderComponent,
  UiSegmentedComponent,
  UiStepperComponent,
  UiTableComponent,
  UiTabsComponent,
} from '@mr/ui';

/** The frame of a page: the head, the way back, tabs, a switch, steps, a table, the side menu, badges. */
@Component({
  selector: 'app-structure-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    UiPageHeaderComponent,
    UiBreadcrumbsComponent,
    UiTabsComponent,
    UiSegmentedComponent,
    UiStepperComponent,
    UiTableComponent,
    UiNavItemComponent,
    UiBadgeComponent,
    UiAvatarComponent,
    UiButtonComponent,
  ],
  template: `
    <ui-breadcrumbs [items]="[{ label: 'Проєкти', link: '/' }, { label: 'Тестовий проєкт' }]" />
    <ui-page-header
      class="mt-2"
      title="Підписки й рахунки"
      subtitle="Кожен модуль оплачується окремо."
    >
      <ui-segmented [options]="periods" [(value)]="days" label="Період" />
      <ui-button variant="primary" icon="plus">Виставити рахунок</ui-button>
    </ui-page-header>

    <div class="grid gap-5 lg:grid-cols-[240px_1fr]">
      <nav class="card p-3" aria-label="Розділи (приклад)">
        <ui-nav-item link="/structure" icon="board" hint="TES">Дошка</ui-nav-item>
        <ui-nav-item link="/x-workload" icon="calendar" badge="нове">Завантаження</ui-nav-item>
        <ui-nav-item link="/x-billing" icon="file" [dot]="true">Оплата</ui-nav-item>
        <p class="mt-3 mb-1 px-3 text-xs font-semibold text-muted">variant="bar" (oblik, kadry)</p>
        <ui-nav-item link="/structure" icon="user" variant="bar">Працівники</ui-nav-item>
        <ui-nav-item link="/x-staffing" icon="board" variant="bar">Штатний розпис</ui-nav-item>
      </nav>
      <div class="flex min-w-0 flex-col gap-5">
        <ui-stepper [steps]="['Файл', 'Перевірка', 'Імпорт']" [current]="step()" />
        <ui-tabs [tabs]="tabs" [(value)]="tab" label="Рахунки" panelId="g-invoices" />
        <div id="g-invoices" role="tabpanel">
          <ui-table
            [empty]="tab() === 'off'"
            emptyTitle="Скасованих рахунків немає"
            label="Рахунки"
            [scrollable]="true"
          >
            <table class="table-base">
              <thead>
                <tr>
                  <th>Рахунок</th>
                  <th>Платник</th>
                  <th>Сума</th>
                  <th>Стан</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>№ ОП-2026-00001</td>
                  <td>
                    <span class="flex items-center gap-2"
                      ><ui-avatar name="Олена Вигадана" />Олена Вигадана</span
                    >
                  </td>
                  <td class="tabular-nums">1 477,50 грн</td>
                  <td><ui-badge tone="ok">Оплачено</ui-badge></td>
                </tr>
                <tr>
                  <td>№ ОП-2026-00002</td>
                  <td>
                    <span class="flex items-center gap-2"><ui-avatar />Не призначено</span>
                  </td>
                  <td class="tabular-nums">690,00 грн</td>
                  <td><ui-badge tone="warning">Чекає оплати</ui-badge></td>
                </tr>
              </tbody>
            </table>
          </ui-table>
        </div>
      </div>
    </div>
  `,
})
export class StructurePage {
  protected readonly periods = [
    { value: '7', label: '7 днів' },
    { value: '14', label: '14 днів' },
    { value: '30', label: '30 днів' },
  ];
  protected readonly days = signal('14');
  protected readonly tabs = [
    { id: 'open', label: 'Відкриті', count: 1 },
    { id: 'paid', label: 'Оплачені', count: 1 },
    { id: 'off', label: 'Скасовані' },
  ];
  protected readonly tab = signal('open');
  protected readonly step = signal(1);
}
