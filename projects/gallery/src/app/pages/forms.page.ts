import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  UiCheckboxComponent,
  UiCodeInputComponent,
  UiPasswordInputComponent,
  UiPhoneInputComponent,
  UiSelectComponent,
  UiSuggestInputComponent,
  UiTimeInputComponent,
  type SelectOption,
} from '@mr/ui';

/** The fields of forms: a list, a password, a phone, a time, a code, ticks and switches. */
@Component({
  selector: 'app-forms-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    UiSelectComponent,
    UiPasswordInputComponent,
    UiPhoneInputComponent,
    UiTimeInputComponent,
    UiCodeInputComponent,
    UiSuggestInputComponent,
    UiCheckboxComponent,
  ],
  template: `
    <h1 class="text-[26px] font-semibold">Поля форм</h1>
    <p class="mt-1 mb-6 max-w-[720px] text-muted">
      Усі поля працюють з <code>[(value)]</code> і з <code>[formField]</code> Signal Forms; помилка
      видна, коли поле покинули.
    </p>
    <div class="card grid max-w-[880px] gap-5 p-5 sm:grid-cols-2">
      <div>
        <label class="label" for="g-role">Роль</label>
        <ui-select inputId="g-role" [options]="roles" [(value)]="role" />
      </div>
      <div>
        <label class="label" for="g-person">Виконавець</label>
        <ui-select inputId="g-person" [options]="people" [clearable]="true" [(value)]="person" />
      </div>
      <div>
        <label class="label" for="g-pass">Пароль</label>
        <ui-password-input>
          <input id="g-pass" class="input" type="password" autocomplete="new-password" />
        </ui-password-input>
      </div>
      <div>
        <label class="label" for="g-tck">ТЦК (підказки під час набору)</label>
        <ui-suggest-input [options]="tck" [(value)]="place" ariaLabel="ТЦК" />
      </div>
      <div>
        <span class="label">Телефон</span>
        <ui-phone-input [(value)]="phone" ariaLabel="Телефон" />
      </div>
      <div>
        <span class="label">Час</span>
        <ui-time-input [(value)]="time" ariaLabel="Час" />
      </div>
      <div>
        <label class="label" for="g-code">Код із застосунку</label>
        <ui-code-input inputId="g-code" [autofocus]="false" [(value)]="code" />
      </div>
      <div class="flex flex-col gap-3">
        <ui-checkbox [(checked)]="saved">Коди збережено в надійному місці</ui-checkbox>
        <ui-checkbox [switch]="true" [(checked)]="mails" hint="Раз на день, о 9:00">
          Листи про нові задачі
        </ui-checkbox>
        <ui-checkbox [indeterminate]="true" hint="Обрано 2 з 3">Усі документи</ui-checkbox>
        <ui-checkbox [disabled]="true" [checked]="true">Недоступно</ui-checkbox>
        <div role="radiogroup" aria-label="Формат файлу" class="flex gap-5 text-sm">
          <label class="flex items-center gap-2"
            ><input type="radio" class="radio" name="g-format" checked /> Word (.docx)</label
          >
          <label class="flex items-center gap-2"
            ><input type="radio" class="radio" name="g-format" /> PDF</label
          >
        </div>
      </div>
    </div>
  `,
})
export class FormsPage {
  protected readonly roles: SelectOption[] = [
    { value: 'lead', label: 'Керівник проєкту', hint: 'Налаштування, колонки, учасники' },
    { value: 'member', label: 'Учасник', hint: 'Створює й змінює задачі' },
    { value: 'viewer', label: 'Спостерігач', hint: 'Лише перегляд' },
  ];
  protected readonly people: SelectOption[] = [
    { value: 'p1', label: 'Олена Вигадана', person: 'Олена Вигадана' },
    { value: 'p2', label: 'Тарас Приклад', person: 'Тарас Приклад' },
  ];
  protected readonly tck: SelectOption[] = [
    { value: 'Шевченківський РТЦК та СП', label: 'Шевченківський РТЦК та СП', hint: 'м. Київ' },
    { value: 'Галицький РТЦК та СП', label: 'Галицький РТЦК та СП', hint: 'м. Львів' },
  ];
  protected readonly role = signal('member');
  protected readonly person = signal('');
  protected readonly place = signal('');
  protected readonly phone = signal('+380671234567');
  protected readonly time = signal('09:30');
  protected readonly code = signal('');
  protected readonly saved = signal(false);
  protected readonly mails = signal(true);
}
