import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { UiAppIconComponent } from '../lib/components/app-icon.component';
import { UiEmptyStateComponent } from '../lib/components/empty-state.component';
import { UiIconComponent } from '../lib/components/icon.component';
import { UiPageLoaderComponent } from '../lib/components/page-loader.component';
import { UiQrCodeComponent } from '../lib/components/qr-code.component';
import { UiRecoveryCodesComponent } from '../lib/components/recovery-codes.component';
import { UiSkeletonListComponent } from '../lib/components/skeleton-list.component';
import { UiTwoFactorSetupComponent } from '../lib/components/two-factor-setup.component';
import { ICON_PATHS } from '../lib/constants/icons.constants';

/** A small made-up QR grid (21×21, the corner squares) — enough to see the component draw it. */
function demoQr() {
  const size = 21;
  const cells: string[] = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const corner = (cx: number, cy: number) => {
        const dx = x - cx,
          dy = y - cy;
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false;
        return (
          dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)
        );
      };
      cells.push(
        corner(0, 0) || corner(14, 0) || corner(0, 14) || (x * 7 + y * 3) % 5 === 0 ? '1' : '0',
      );
    }
  return { size, cells: cells.join('') };
}

const meta: Meta = {
  title: 'Інше',
  id: 'misc',
  decorators: [
    moduleMetadata({
      imports: [
        UiIconComponent,
        UiAppIconComponent,
        UiEmptyStateComponent,
        UiSkeletonListComponent,
        UiPageLoaderComponent,
        UiQrCodeComponent,
        UiTwoFactorSetupComponent,
        UiRecoveryCodesComponent,
      ],
    }),
  ],
};
export default meta;

export const Icons: StoryObj = {
  name: 'Іконки',
  render: () => ({
    props: { names: Object.keys(ICON_PATHS) },
    template: `
      <ul class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
        @for (n of names; track n) {
          <li class="flex items-center gap-2 text-sm"><ui-icon [name]="$any(n)" />{{ n }}</li>
        }
      </ul>`,
  }),
};

export const AppIcons: StoryObj = {
  name: 'Знаки модулів',
  render: () => ({
    template: `
      <div class="flex items-center gap-4">
        <ui-app-icon app="portal" [size]="40" label="Портал" /><ui-app-icon app="oblik" [size]="40" label="Військовий облік" />
        <ui-app-icon app="kadry" [size]="40" label="Облік працівників" /><ui-app-icon app="projects" [size]="40" label="Керування проєктами" />
        <ui-app-icon app="projects" [size]="40" [locked]="true" label="Керування проєктами — закрито" />
      </div>`,
  }),
};

export const EmptyAndLoading: StoryObj = {
  name: 'Порожньо й завантаження',
  render: () => ({
    template: `
      <div class="grid gap-5 sm:grid-cols-2">
        <div class="card"><ui-empty-state icon="table" title="Рахунків ще немає" text="Виставте перший рахунок угорі." /></div>
        <div class="card p-4"><ui-skeleton-list [rows]="4" [avatar]="true" /></div>
      </div>
      <div class="mt-5 h-48"><ui-page-loader label="Відкриваємо підписки й рахунки…" /></div>`,
  }),
};

export const TwoFactorSetup: StoryObj = {
  name: 'Вхід з кодом: налаштування',
  render: () => ({
    props: {
      setup: { secret: '5PXNRPCWDYV2K7QM', otpauthUrl: 'otpauth://totp/demo', qr: demoQr() },
    },
    template: `<div class="max-w-[560px]"><ui-two-factor-setup [setup]="setup" /></div>`,
  }),
};

export const RecoveryCodes: StoryObj = {
  name: 'Резервні коди',
  render: () => ({
    props: { codes: ['K7QM-9XDA', 'P2RT-4HNB', 'Z8WC-3JKE', 'M5FX-7QPA', 'C4VB-2NMD'] },
    template: `<div class="max-w-[440px]"><ui-recovery-codes [codes]="codes" email="demo@example.com" appName="Портал" /></div>`,
  }),
};
