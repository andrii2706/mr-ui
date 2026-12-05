import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { UiCheckboxComponent } from '../lib/components/checkbox.component';
import { UiCodeInputComponent } from '../lib/components/code-input.component';
import { UiDateInputComponent } from '../lib/components/date-input.component';
import { UiPasswordInputComponent } from '../lib/components/password-input.component';
import { UiPhoneInputComponent } from '../lib/components/phone-input.component';
import { UiSelectComponent } from '../lib/components/select.component';
import { UiSuggestInputComponent } from '../lib/components/suggest-input.component';
import { UiTimeInputComponent } from '../lib/components/time-input.component';
import type { SelectOption } from '../lib/interfaces/select.interface';

const roles: SelectOption[] = [
  { value: 'lead', label: 'Керівник проєкту', hint: 'Налаштування, колонки, учасники' },
  { value: 'member', label: 'Учасник', hint: 'Створює й змінює задачі' },
  { value: 'viewer', label: 'Спостерігач', hint: 'Лише перегляд' },
];
const people: SelectOption[] = [
  { value: 'p1', label: 'Олена Вигадана', person: 'Олена Вигадана' },
  { value: 'p2', label: 'Тарас Приклад', person: 'Тарас Приклад' },
  { value: '', label: 'Не призначено', empty: true },
];
const ranks: SelectOption[] = [
  { value: '2', label: 'солдат', group: 'Чинні звання' },
  { value: '3', label: 'старший солдат', group: 'Чинні звання' },
  { value: '4', label: 'молодший сержант', group: 'Чинні звання' },
  { value: '101', label: 'рядовий', group: 'Старі звання (з документів)' },
  { value: '102', label: 'єфрейтор', group: 'Старі звання (з документів)' },
  { value: '99', label: 'Інше звання…', group: 'Старі звання (з документів)' },
];

const meta: Meta = {
  title: 'Поля форм',
  id: 'forms',
  decorators: [
    moduleMetadata({
      imports: [
        UiSelectComponent,
        UiPasswordInputComponent,
        UiPhoneInputComponent,
        UiTimeInputComponent,
        UiCodeInputComponent,
        UiSuggestInputComponent,
        UiCheckboxComponent,
        UiDateInputComponent,
      ],
    }),
  ],
};
export default meta;

export const Select: StoryObj<UiSelectComponent> = {
  name: 'Список',
  args: { placeholder: 'Оберіть…', size: 'md', disabled: false, invalid: false, clearable: false },
  argTypes: { size: { control: 'inline-radio', options: ['md', 'sm'] } },
  render: (args) => ({
    props: { ...args, roles, value: 'member' },
    template: `
      <div class="max-w-[360px] pb-56">
        <label class="label" for="sb-role">Роль</label>
        <ui-select inputId="sb-role" [options]="roles" [(value)]="value" [size]="size" [disabled]="disabled"
          [invalid]="invalid" [clearable]="clearable" [placeholder]="placeholder" />
        <p class="mt-2 font-mono text-xs text-muted">value: {{ value || '—' }}</p>
      </div>`,
  }),
};

export const SelectGroups: StoryObj = {
  name: 'Список з групами',
  render: () => ({
    props: { ranks, value: '2' },
    template: `
      <div class="max-w-[360px] pb-72">
        <label class="label" for="sb-rank">Звання</label>
        <ui-select inputId="sb-rank" [options]="ranks" [(value)]="value" />
      </div>`,
  }),
};

export const SelectPeople: StoryObj = {
  name: 'Список людей',
  render: () => ({
    props: { people, value: '' },
    template: `
      <div class="max-w-[360px] pb-48">
        <label class="label" for="sb-person">Виконавець</label>
        <ui-select inputId="sb-person" [options]="people" [(value)]="value" />
      </div>`,
  }),
};

export const Password: StoryObj = {
  name: 'Пароль',
  render: () => ({
    template: `
      <div class="max-w-[360px]">
        <label class="label" for="sb-pass">Пароль</label>
        <ui-password-input><input id="sb-pass" class="input" type="password" autocomplete="new-password" /></ui-password-input>
      </div>`,
  }),
};

export const PhoneTimeDate: StoryObj = {
  name: 'Телефон, час, дата',
  render: () => ({
    props: {
      phone: '+380671234567',
      time: '09:30',
      date: '2026-12-31',
      deadline: '2026-12-19T18:00',
    },
    template: `
      <div class="grid max-w-[720px] gap-5 pb-72 sm:grid-cols-2">
        <div><span class="label">Телефон</span><ui-phone-input [(value)]="phone" ariaLabel="Телефон" /></div>
        <div><span class="label">Час</span><ui-time-input [(value)]="time" ariaLabel="Час" /></div>
        <div><label class="label" for="sb-date">Оплачено до</label><ui-date-input inputId="sb-date" [(value)]="date" /></div>
        <div><label class="label" for="sb-dl">Дедлайн</label>
          <ui-date-input inputId="sb-dl" [withTime]="true" defaultTime="18:00" align="right" [(value)]="deadline" /></div>
      </div>`,
  }),
};

export const Suggest: StoryObj = {
  name: 'Підказки під час набору',
  render: () => ({
    props: {
      value: '',
      options: [
        { value: 'Шевченківський РТЦК та СП', label: 'Шевченківський РТЦК та СП', hint: 'м. Київ' },
        { value: 'Галицький РТЦК та СП', label: 'Галицький РТЦК та СП', hint: 'м. Львів' },
      ],
    },
    template: `<div class="max-w-[420px] pb-40"><ui-suggest-input [options]="options" [(value)]="value" ariaLabel="ТЦК" /></div>`,
  }),
};

export const Code: StoryObj = {
  name: 'Код із застосунку',
  render: () => ({
    props: { code: '' },
    template: `
      <div class="max-w-[320px]">
        <label class="label" for="sb-code">Код із застосунку</label>
        <ui-code-input inputId="sb-code" [autofocus]="false" [(value)]="code" />
      </div>`,
  }),
};

export const Checkboxes: StoryObj<UiCheckboxComponent> = {
  name: 'Прапорці й перемикачі',
  render: () => ({
    props: { saved: false, mails: true },
    template: `
      <div class="flex max-w-[420px] flex-col gap-3">
        <ui-checkbox [(checked)]="saved">Коди збережено в надійному місці</ui-checkbox>
        <ui-checkbox [switch]="true" [(checked)]="mails" hint="Раз на день, о 9:00">Листи про нові задачі</ui-checkbox>
        <ui-checkbox [disabled]="true" [checked]="true">Недоступно</ui-checkbox>
      </div>`,
  }),
};
