import { uiMenuPosition, uiMenuSections, uiOrderedActions } from './menu.utils';

describe('меню дій рядка', () => {
  const viewport = { width: 1280, height: 800 };

  it('відкривається вниз під кнопкою, праворуч по її краю', () => {
    expect(uiMenuPosition({ top: 100, bottom: 132, right: 1200 }, viewport)).toEqual({
      right: 80,
      top: 136,
      bottom: null,
    });
  });

  it('рядок унизу сторінки — меню відкривається вгору', () => {
    expect(uiMenuPosition({ top: 700, bottom: 732, right: 1200 }, viewport)).toEqual({
      right: 80,
      top: null,
      bottom: 104,
    });
  });

  it('кнопка біля лівого краю — меню йде від її лівого краю, не за межі вікна', () => {
    expect(uiMenuPosition({ top: 100, bottom: 132, left: 24, right: 200 }, viewport)).toEqual({
      right: null,
      left: 24,
      top: 136,
      bottom: null,
    });
  });

  it('вузький телефон — меню лишається у вікні', () => {
    const phone = { width: 300, height: 600 };
    expect(uiMenuPosition({ top: 100, bottom: 132, left: 120, right: 220 }, phone).left).toBe(40);
  });

  it('небезпечні дії — в кінці', () => {
    const order = uiOrderedActions([
      { label: 'Заблокувати', danger: true },
      { label: 'Редагувати' },
      { label: 'Скинути пароль' },
    ]).map((a) => a.label);
    expect(order).toEqual(['Редагувати', 'Скинути пароль', 'Заблокувати']);
  });
});

describe('групи пунктів меню', () => {
  const labels = (actions: Parameters<typeof uiMenuSections>[0]) =>
    uiMenuSections(actions).map((s) => [s.group ?? null, s.items.map((a) => a.label)]);

  it('без груп — як і раніше: звичайні, потім небезпечні окремо', () => {
    expect(
      labels([{ label: 'Видалити', danger: true }, { label: 'Редагувати' }, { label: 'PDF' }]),
    ).toEqual([
      [null, ['Редагувати', 'PDF']],
      [null, ['Видалити']],
    ]);
  });

  it('пункти однієї групи — разом, групи в порядку першої появи', () => {
    expect(
      labels([
        { label: 'Наказ про прийняття', group: 'При прийнятті' },
        { label: 'Заява на відпустку', group: 'Під час роботи' },
        { label: 'Трудовий договір', group: 'При прийнятті' },
        { label: 'Наказ про звільнення', group: 'Звільнення' },
      ]),
    ).toEqual([
      ['При прийнятті', ['Наказ про прийняття', 'Трудовий договір']],
      ['Під час роботи', ['Заява на відпустку']],
      ['Звільнення', ['Наказ про звільнення']],
    ]);
  });

  it('небезпечний пункт групи — останній у своїй групі, без групи — у самому кінці', () => {
    expect(
      labels([
        { label: 'Звільнити', group: 'Звільнення', danger: true },
        { label: 'Наказ про звільнення', group: 'Звільнення' },
        { label: 'Видалити картку', danger: true },
        { label: 'Відкрити картку' },
      ]),
    ).toEqual([
      ['Звільнення', ['Наказ про звільнення', 'Звільнити']],
      [null, ['Відкрити картку']],
      [null, ['Видалити картку']],
    ]);
  });

  it('порожній список — без груп', () => {
    expect(uiMenuSections([])).toEqual([]);
  });
});
