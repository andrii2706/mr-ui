# Зміни @mr/ui

## 0.6.0 — усі спільні компоненти в бібліотеці, Storybook

Застосунки (портал, військовий облік, облік працівників, проєкти) більше не тримають власних копій — усе нижче
тепер тільки тут.

- **Кнопки**: `ui-button` (primary · secondary · ghost · danger · link, sm, icon, busy, усі aria-атрибути),
  `a[uiButton]` — посилання у вигляді кнопки, `ui-icon-button`, `ui-chip` (фільтр з aria-pressed), `ui-menu` («⋯»).
- **Вікна й повідомлення**: `ui-modal`, `UiConfirmService` + `ui-confirm-host` (замість window.confirm і
  «зміни не збережено»), `UiToastService` + `ui-toast-host` (снекбари, «Скасувати» з кільцем часу), `ui-alert`.
- **Поля форм**: `ui-select` (пошук від 9 пунктів, люди, квадрати, «—», [formField]), `ui-password-input`,
  `ui-form-field`, `ui-phone-input`, `ui-time-input`, `ui-code-input`, `ui-suggest-input`, `ui-checkbox` (і перемикач).
- **Сторінка**: `ui-page-header`, `ui-breadcrumbs`, `ui-nav-item`, `ui-tabs`, `ui-segmented`, `ui-stepper`,
  `ui-table` (кістяк, порожньо, прокрутка), `ui-badge`, `ui-avatar`, `ui-copyright`.
- **Вхід з кодом**: `ui-qr-code`, `ui-two-factor-setup`, `ui-recovery-codes`; утиліти `uiNormalizeCode`, `uiQrPath`,
  `uiGroupedSecret`, `uiRecoveryCodesText`, `uiSaveText`; телефон — `uiSplitPhone`, `uiJoinPhone`, `uiFormatPhone`.
- **Storybook**: `npm run storybook` — кожен компонент з прикладами, властивостями з коментарів коду й перевіркою
  доступності; теми модулів і темний режим перемикаються вгорі.
- peerDependencies: `@angular/forms`, `@angular/router`.

## 0.5.0 — фільтри, кнопки-посилання, прапорці

- `.chip` — кнопка-фільтр («Лише мої», «Проблеми», типи задач): `aria-pressed="true"` чи `.is-active` — обрано.
- `.link-btn` (+ `.link-btn-muted`, `.link-btn-danger`) — кнопка, що виглядає як посилання: «Додати опис», «Скасувати».
- `.checkbox`, `.radio` — рідні прапорець і перемикач у кольорі модуля, 16 px.
- `.segmented-item[aria-checked='true']` — обраний пункт перемикача з `role="radio"`.

## 0.4.0 — новий вигляд

- Два стилі на одних токенах: **Аврора** (портал, «Керування проєктами»: м’яке сяйво на тлі, скляні картки, округлі
  кнопки з градієнтом, заголовки Unbounded) і **Строгий** («Військовий облік», «Кадри»: тверді білі панелі, менші радіуси,
  щільніші таблиці, акцент модуля — смарагдовий і індиго). Стиль обирає `data-theme` на `<html>`.
- Світла й темна теми: за системою (`prefers-color-scheme`) або вибором людини — `UiThemeService` ставить `data-mode` на
  `<html>`; вибір один на весь домен (localStorage `mr-mode` + cookie `mr_mode` для SSR: `withThemeAttribute()` і
  `themeFromCookieHeader()` у server.ts — без спалаху світлого). Компоненти `ui-theme-toggle` (кнопка у верхній панелі) і
  `ui-theme-picker` («Оформлення»: світла, темна, як у системі; також у панелі «Доступність»).
- Токени й класи переїхали з застосунків у бібліотеку: `bg-canvas/surface/sunken`, `border-line(-strong)`,
  `text-ink/muted/faint`, `brand-50…900`, `text-on-brand`, `danger/warning/ok/info`; `.card`, `.btn*`, `.badge`, `.input`,
  `.label`, `.table-base`, `.icon-btn`, `.menu-item`, `.segmented*`, `.ui-stat`, модальні вікна, `.app-select-*`,
  `.app-popover`, `.app-switch`, `.chip-*`, `.ui-auth-hero` і `.ui-preview-frame` (бокова панель сторінки входу).
  Застосунки більше не тримають власних кольорів: жодного літерального кольору в шаблонах.
- Шрифти: Onest (текст), Unbounded (заголовки Аврори), Geist Mono (коди) — застосунок імпортує `@fontsource-variable/*`.
- `ui-app-switcher`: поточний модуль на своєму місці, позначений (`aria-current`), нові іконки модулів (градієнти Аврори).
- `ui-empty-state`: порожній список чи завершена черга — що тут і що зробити.
- Доступність: рамки полів ≥ 3 : 1 і в темній темі; «Високий контраст» прибирає сяйво й скло; `prefers-reduced-transparency`
  — тверді панелі.

## 0.3.0

- Перемикач застосунків `ui-app-switcher` (current, rail): «Портал» і відкриті модулі акаунта (портал віддає їх у
  `GET /api/portal/auth/access`), модуль — через SSO порталу; той самий вигляд у всіх чотирьох застосунках.
- Лоадери переходів: `[uiLeave]` на посиланні в інший застосунок — одразу заставка «Відкриваємо «…»…» /
  «Повертаємо на портал…» з іконкою (`UiActivityService.leave()`), «назад» з кешу браузера її прибирає.
- Лоадери дій: `uiActivityInterceptor` — тонка смужка вгорі на кожен POST / PUT / PATCH / DELETE (після 200 мс,
  щонайменше 400 мс); `UI_QUIET_REQUEST` — запит без смужки. Обидва лоадери показує `ui-activity-host`.
- peerDependencies: `rxjs`.

## 0.2.0

- Пакет `@andrii2706/mr-ui` у GitHub Packages (приватний). Застосунки ставлять його як `"@mr/ui": "npm:@andrii2706/mr-ui@^0.2.0"`,
  імпорт той самий — `from '@mr/ui'`; копії `src/mr-ui` і `scripts/sync.mjs` прибрано. Тема — `@import '@mr/ui/theme.css'`.
- Поле дати й часу `ui-date-input`: ДД.ММ.РРРР з маскою, календар (дні, місяці, роки, понеділок першим), години кроком 30 хв.
- Бездіяльність: `UiIdleService` (10 хв, попередження за 1 хв, спільний годинник для всіх вкладок домену, перевірка після сну
  й повернення на вкладку) і `ui-idle-host` — заставка одразу, без показу сторінки, далі портал.

## 0.1.0

- Окремий репозиторій `mr-ui`: бібліотека й галерея. Застосунки отримують копію через `scripts/sync.mjs` у `src/mr-ui`
  і імпортують `@mr/ui`; із platform/ портала `ui` прибрано.
- Тема: 4 модулі на daisyUI 5, контраст рамок полів (3,35 : 1) і плейсхолдерів (5,09 : 1), фокус, цілі ≥ 24 px, менше руху,
  Windows high contrast.
- Високий контраст: білий ґрунт, темніший текст, сірі рамки (#8a8e82) замість чорних обведень карток, бейджів і вкладок.
- «Доступність»: панель і сервіс — розмір тексту, контраст, рух, підкреслені посилання, інтервали тексту, сильніший фокус.
- Лоадери: сторінка (`ui-page-loader`), частина (`ui-skeleton-list`), кнопка (`[uiBusy]`), правило 200 / 400 мс.
- Довга дія: `LongActionService` + `ui-long-action-host`, сторінка поза досяжністю (inert), оголошення для читача екрана.
- Іконки: 57 контурних іконок + іконки модулів.
