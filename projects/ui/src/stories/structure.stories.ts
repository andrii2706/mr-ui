import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { UiAvatarComponent } from '../lib/components/avatar.component';
import { UiBadgeComponent } from '../lib/components/badge.component';
import { UiBreadcrumbsComponent } from '../lib/components/breadcrumbs.component';
import { UiButtonComponent } from '../lib/components/button.component';
import { UiCopyrightComponent } from '../lib/components/copyright.component';
import { UiNavItemComponent } from '../lib/components/nav-item.component';
import { UiPageHeaderComponent } from '../lib/components/page-header.component';
import { UiSaveBarComponent } from '../lib/components/save-bar.component';
import { UiSegmentedComponent } from '../lib/components/segmented.component';
import { UiShellComponent } from '../lib/components/shell.component';
import { UiStepperComponent } from '../lib/components/stepper.component';
import { UiTableComponent } from '../lib/components/table.component';
import { UiTabsComponent } from '../lib/components/tabs.component';

const meta: Meta = {
  title: 'Сторінка й таблиці',
  id: 'structure',
  decorators: [
    moduleMetadata({
      imports: [
        UiAvatarComponent,
        UiBadgeComponent,
        UiBreadcrumbsComponent,
        UiButtonComponent,
        UiCopyrightComponent,
        UiNavItemComponent,
        UiPageHeaderComponent,
        UiSaveBarComponent,
        UiSegmentedComponent,
        UiShellComponent,
        UiStepperComponent,
        UiTableComponent,
        UiTabsComponent,
      ],
    }),
  ],
};
export default meta;

export const PageHeader: StoryObj = {
  name: 'Заголовок сторінки',
  render: () => ({
    props: {
      days: '14',
      periods: [
        { value: '7', label: '7 днів' },
        { value: '14', label: '14 днів' },
        { value: '30', label: '30 днів' },
      ],
    },
    template: `
      <ui-breadcrumbs [items]="[{ label: 'Проєкти', link: '/' }, { label: 'Тестовий проєкт' }]" />
      <ui-page-header class="mt-2" title="Підписки й рахунки" subtitle="Кожен модуль оплачується окремо.">
        <ui-segmented [options]="periods" [(value)]="days" label="Період" />
        <ui-button variant="primary" icon="plus">Виставити рахунок</ui-button>
      </ui-page-header>`,
  }),
};

export const Tabs: StoryObj<UiTabsComponent> = {
  name: 'Таби',
  render: () => ({
    props: {
      tab: 'open',
      tabs: [
        { id: 'open', label: 'Відкриті', count: 3 },
        { id: 'paid', label: 'Оплачені', count: 12 },
        { id: 'off', label: 'Скасовані', disabled: true },
      ],
    },
    template: `
      <ui-tabs [tabs]="tabs" [(value)]="tab" label="Рахунки" panelId="sb-panel" />
      <div id="sb-panel" role="tabpanel" class="mt-3 text-sm text-muted">Обрано: {{ tab }}</div>`,
  }),
};

export const Segmented: StoryObj<UiSegmentedComponent> = {
  name: 'Сегменти',
  args: { size: 'md', stretch: false },
  argTypes: { size: { control: 'inline-radio', options: ['md', 'sm'] } },
  render: (args) => ({
    props: {
      ...args,
      value: 'progress',
      options: [
        { value: 'todo', label: 'Не почато' },
        { value: 'progress', label: 'У роботі' },
        { value: 'done', label: 'Готово' },
      ],
    },
    template: `<div class="max-w-[420px]"><ui-segmented [options]="options" [(value)]="value" label="Що означає колонка" [size]="size" [stretch]="stretch" /></div>`,
  }),
};

export const Stepper: StoryObj<UiStepperComponent> = {
  name: 'Кроки',
  args: { current: 1 },
  argTypes: { current: { control: { type: 'range', min: 0, max: 3 } } },
  render: (args) => ({
    props: args,
    template: `<ui-stepper [steps]="['Файл', 'Перевірка', 'Імпорт']" [current]="current" />`,
  }),
};

export const Table: StoryObj<UiTableComponent> = {
  name: 'Таблиця',
  args: { loading: false, empty: false },
  render: (args) => ({
    props: args,
    template: `
      <ui-table [loading]="loading" [empty]="empty" emptyTitle="Рахунків ще немає" emptyText="Виставте перший рахунок угорі." label="Рахунки" [scrollable]="true">
        <table class="table-base">
          <thead><tr><th>Рахунок</th><th>Платник</th><th>Сума</th><th>Стан</th></tr></thead>
          <tbody>
            <tr><td>№ ОП-2026-00001</td><td><span class="flex items-center gap-2"><ui-avatar name="Олена Вигадана" />Олена Вигадана</span></td>
              <td class="tabular-nums">1 477,50 грн</td><td><ui-badge tone="ok">Оплачено</ui-badge></td></tr>
            <tr><td>№ ОП-2026-00002</td><td><span class="flex items-center gap-2"><ui-avatar />Не призначено</span></td>
              <td class="tabular-nums">690,00 грн</td><td><ui-badge tone="warning">Чекає оплати</ui-badge></td></tr>
          </tbody>
        </table>
      </ui-table>`,
  }),
};

export const NavItems: StoryObj<UiNavItemComponent> = {
  name: 'Бокове меню',
  render: () => ({
    template: `
      <nav class="card max-w-[260px] p-3" aria-label="Розділи">
        <ui-nav-item link="/" icon="folder" [exact]="true">Проєкти</ui-nav-item>
        <ui-nav-item link="/board" icon="board" hint="TES">Дошка</ui-nav-item>
        <ui-nav-item link="/workload" icon="calendar" badge="нове">Завантаження</ui-nav-item>
        <ui-nav-item link="/billing" icon="file" dot="warning">Оплата</ui-nav-item>
      </nav>
      <nav class="card mt-4 max-w-[260px] p-3" aria-label="Розділи (суворий стиль)">
        <ui-nav-item link="/" icon="user" [exact]="true" variant="bar">Працівники</ui-nav-item>
        <ui-nav-item link="/staffing" icon="board" variant="bar">Штатний розпис</ui-nav-item>
      </nav>
      <ui-copyright class="mt-4" />`,
  }),
};

export const BadgesAvatars: StoryObj<UiBadgeComponent> = {
  name: 'Бейджі й аватари',
  render: () => ({
    template: `
      <div class="flex flex-wrap items-center gap-2">
        <ui-badge>чернетка</ui-badge><ui-badge tone="brand">нове</ui-badge><ui-badge tone="ok">активна</ui-badge>
        <ui-badge tone="info">пробна</ui-badge><ui-badge tone="warning">не оплачено</ui-badge><ui-badge tone="danger">закрито</ui-badge>
      </div>
      <div class="mt-4 flex items-center gap-2">
        <ui-avatar name="Олена Вигадана" [size]="32" /><ui-avatar name="Тарас Приклад" /><ui-avatar [size]="24" />
      </div>`,
  }),
};

export const ShellAndSaveBar: StoryObj<UiSaveBarComponent> = {
  name: 'Каркас і панель збереження',
  render: () => ({
    template: `
      <ui-shell>
        <nav shell-nav class="h-full border-r border-line bg-surface p-3" aria-label="Розділи">
          <ui-nav-item link="/" icon="user" [exact]="true" variant="bar">Працівники</ui-nav-item>
          <ui-nav-item link="/staffing" icon="board" variant="bar">Штатний розпис</ui-nav-item>
        </nav>
        <div class="p-6">
          <h1 class="text-xl">Картка працівника</h1>
          <p class="mt-2 max-w-prose text-sm text-muted">
            Панель стоїть унизу вікна праворуч від меню (--ui-sidebar-width), хоч яка коротка колонка, у якій вона в розмітці.
          </p>
          <ui-save-bar>
            Зміни не збережено
            <div save-bar-actions>
              <ui-button>Скасувати</ui-button>
              <ui-button variant="primary">Зберегти</ui-button>
            </div>
          </ui-save-bar>
        </div>
      </ui-shell>`,
  }),
};
