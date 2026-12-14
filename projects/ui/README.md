# @mr/ui — бібліотека інтерфейсу платформи «Облік персоналу»

Окремий репозиторій `mr-ui`: бібліотека (`projects/ui`) і галерея (`projects/gallery`, `npm start` → http://localhost:4400).
Усе MIT і без ключів ліцензій: daisyUI 5 дає прості елементи класами, Angular CDK — поведінку (фокус, оверлеї, оголошення),
а поверх ідуть наші компоненти. За замовчуванням усе відповідає WCAG 2.2 AA.

## Як застосунок отримує бібліотеку

Пакет приватний: `@andrii2706/mr-ui` у GitHub Packages. Застосунок ставить його під іменем `@mr/ui` (аліас npm),
тож імпорт усюди `from '@mr/ui'`.

```bash
npm install @mr/ui@npm:@andrii2706/mr-ui     # у package.json: "@mr/ui": "npm:@andrii2706/mr-ui@^0.4.0"
```

- `.npmrc` поруч із `package.json` — `@andrii2706:registry=https://npm.pkg.github.com` і
  `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}`; сам токен — лише у змінній середовища.
- `styles.css` — `@import 'tailwindcss';`, потім `@import '@mr/ui/theme.css';`, `@source '../node_modules/@mr/ui';`
  (без `@source` Tailwind не побачить класи всередині компонентів пакета) і шрифти
  `@import '@fontsource-variable/onest'; @import '@fontsource-variable/unbounded'; @import '@fontsource-variable/geist-mono';`.
  Власних кольорів застосунок не тримає: лише токени бібліотеки (`bg-surface`, `text-muted`, `brand-600`, `text-on-brand`…).
- Темна тема: `UiThemeService` інжектнути в корені, `<ui-theme-toggle />` — у верхню панель; у server.ts перед відправкою
  HTML — `withThemeAttribute(html, themeFromCookieHeader(req.headers.cookie))`.
- `index.html` — `<html lang="uk" data-theme="projects">`; теми: `portal`, `projects` (Аврора), `oblik`, `kadry` (Строгий).
- Корінь застосунку — `<ui-skip-link />` першим, далі `<main id="main" tabindex="-1">` і `<ui-long-action-host />`.
  Інжектнути `A11ySettingsService` у корені: тоді вибір людини з «Доступність» застосовується сам.

## Що є (0.1)

| Що                | Як                                                                                                                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Тема модуля       | `theme.css`: Аврора і Строгий, світла й темна, токени й класи всіх застосунків, контраст, фокус, цілі ≥ 24 px, менше руху  |
| Світла / темна    | `UiThemeService`, `<ui-theme-toggle />`, `<ui-theme-picker />`; SSR — `withThemeAttribute()`                               |
| Порожній стан     | `<ui-empty-state icon="users" title="…" text="…">кнопки</ui-empty-state>`                                                  |
| «Доступність»     | `<ui-a11y-panel />`, `A11ySettingsService` — розмір тексту, контраст, рух, посилання, інтервали, фокус; спільне для домену |
| Перейти до змісту | `<ui-skip-link target="main" />`                                                                                           |
| Оголошення        | `AnnouncerService.polite()` / `.assertive()`                                                                               |
| Іконки            | `<ui-icon name="calendar" />` (декоративна) або `label="Календар"` (role=img); `<ui-app-icon id="projects" />`             |
| Лоадер сторінки   | `delayedBusy()` + `<ui-page-loader label="…" />` — м’ячик daisyUI, після 200 мс, щонайменше 400 мс                         |
| Кістяк частини    | `<ui-skeleton-list [rows]="3" [avatar]="true" />` або класи `.skeleton`                                                    |
| Кнопка в роботі   | `<button class="btn btn-primary" [uiBusy]="saving()" [disabled]="saving()">…</button>` — spinner, колір лишається          |
| Довга дія         | `LongActionService.run('Підписуємо…', () => …)` + `<ui-long-action-host />`; помилка — вікно відкривається знову з даними  |

## Правила

- **Сторінка** показує лоадер, **частина й мала дія** — кістяк, **кнопка** — spinner. Довга дія в модалці закриває модалку
  і показує лоадер; якщо дія не вдалася, модалка відкривається знову з усім, що людина ввела, і з причиною.
- Не лише колір: стан завжди дублюється словом або іконкою з назвою.
- Нічого не з’являється раніше ніж через 200 мс і не зникає раніше ніж через 400 мс.
- Кнопки `cursor-pointer`, ціль ≥ 24 × 24 px, фокус видно завжди (2 px, відступ 2 px; «Сильніший фокус» — 3 px + ореол).
- Високий контраст — білий ґрунт, темніший текст і сірі рамки (#8a8e82), без чорних обведень.

## Розробка

```bash
npm start            # галерея на :4400
npm test             # vitest: утиліти бібліотеки й галереї
npm run a11y         # axe-core WCAG 2.2 AA на кожній сторінці галереї (Chromium з Playwright)
npm run build        # ng-packagr → dist/ui
npm run sync -- ../projects   # скопіювати в застосунок
```

Компоненти daisyUI `button`, `card`, `badge`, `input`, `label` поки вимкнені, бо застосунки мають свої однойменні класи.
Їх увімкнуть на етапі 4.

Наступні етапи:

- 2 — поля: date-input, select, combobox, form-field;
- 3 — файли: завантаження, бланк, налаштування списків, аркуші наклейок, сортований список, мітки шаблонів, підпис КЕП;
- 4 — застосунки переходять на класи daisyUI.

## Перемикач застосунків і лоадери переходів та дій (0.3.0)

```ts
// app.config.ts
provideHttpClient(withInterceptors([apiInterceptor, uiActivityInterceptor]));
```

```html
<!-- shell: угорі меню — інші застосунки; один раз у shell — лоадери -->
<ui-app-switcher current="kadry" />
<ui-activity-host />

<!-- будь-яке посилання в інший застосунок (портал, плитка модуля) -->
<a href="/api/portal/sso/oblik" uiLeave="Військовий облік" uiLeaveApp="oblik">…</a>
```

Перехід через код (вихід, бездіяльність): `inject(UiActivityService).leave('Портал', 'portal')` перед `location.assign(...)`.

## Каркас застосунку й панель збереження (0.7.0)

```html
<!-- app.component: меню фіксоване ліворуч від 768 px, сторінка поруч -->
<ui-shell>
  <nav shell-nav aria-label="Розділи">
    <ui-nav-item link="/employees" icon="users" variant="bar">Працівники</ui-nav-item>
  </nav>
  <main id="main" tabindex="-1"><router-outlet /></main>
</ui-shell>

<!-- довга форма: панель унизу вікна праворуч від меню, хоч яка коротка колонка, у якій вона стоїть -->
<ui-save-bar>
  Зміни не збережено
  <div save-bar-actions>
    <ui-button (click)="reset()">Скасувати</ui-button>
    <ui-button variant="primary" type="submit">Зберегти</ui-button>
  </div>
</ui-save-bar>
```

Ширина меню — одна змінна `--ui-shell-nav-width` (16rem; або `navWidth="240px"`). Застосунок з вузькою смугою
задає її сам: `.ui-shell { --ui-shell-nav-width: 72px } @media (min-width: 1280px) { .ui-shell { --ui-shell-nav-width: 16rem } }`.
`ui-shell` передає її як `--ui-sidebar-width` — це місце ліворуч, яке лишають вільним `ui-save-bar` і власні фіксовані
панелі застосунку (`left: var(--ui-sidebar-width)`), тож ніде більше не треба повторювати `md:left-64`.
