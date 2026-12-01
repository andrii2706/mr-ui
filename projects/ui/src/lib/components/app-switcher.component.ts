import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { UiLeaveDirective } from '../directives/leave.directive';
import type { AppIconId } from '../interfaces/icon.interface';
import { UiAppsService } from '../services/apps.service';
import { uiSwitcherItems } from '../utils/apps.utils';
import { UiAppIconComponent } from './app-icon.component';

/**
 * The modules of the domain at the top of the menu of every application — the portal, the modules the account may
 * open and this one (marked, no link): plain links (the session is shared, no second sign-in) with the cover of
 * leaving. `rail` — only icons from 1024 px to 1279 px (the menu of «Військовий облік» turns into a rail there).
 *
 * ```html
 * <ui-app-switcher current="kadry" />
 * ```
 */
@Component({
  selector: 'ui-app-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiAppIconComponent, UiLeaveDirective],
  host: { class: 'block' },
  template: `
    <nav
      class="flex flex-col gap-0.5 rounded-[calc(var(--radius-field)+4px)] border border-line p-1 text-[13px]"
      aria-label="Модулі"
    >
      @for (a of items(); track a.id) {
        @if (a.current) {
          <span
            aria-current="page"
            [attr.title]="rail() ? a.title : null"
            class="flex items-center gap-2.5 truncate rounded-[var(--radius-field)] bg-surface px-1.5 py-1.5 font-medium text-ink shadow-[var(--ui-shadow)]"
            [class.lg:justify-center]="rail()"
            [class.xl:justify-start]="rail()"
            ><ui-app-icon [app]="a.id" [size]="22" /><span
              class="truncate"
              [class.lg:hidden]="rail()"
              [class.xl:inline]="rail()"
              >{{ a.title }}</span
            ></span
          >
        } @else {
          <a
            [href]="a.href"
            [uiLeave]="a.title"
            [uiLeaveApp]="a.id"
            [attr.title]="rail() ? a.title : null"
            [attr.aria-label]="rail() ? a.title : null"
            class="group flex cursor-pointer items-center gap-2.5 truncate rounded-[var(--radius-field)] px-1.5 py-1.5 font-medium text-muted no-underline hover:bg-sunken hover:text-ink"
            [class.lg:justify-center]="rail()"
            [class.xl:justify-start]="rail()"
            ><ui-app-icon
              [app]="a.id"
              [size]="22"
              class="opacity-75 group-hover:opacity-100"
            /><span class="truncate" [class.lg:hidden]="rail()" [class.xl:inline]="rail()">{{
              a.title
            }}</span></a
          >
        }
      }
    </nav>
  `,
})
export class UiAppSwitcherComponent {
  private readonly apps = inject(UiAppsService);
  /** This application — marked, without a link. */
  readonly current = input.required<AppIconId>();
  /** Icons only from 1024 px to 1279 px. */
  readonly rail = input(false);

  protected readonly items = computed(() => uiSwitcherItems(this.current(), this.apps.open()));

  constructor() {
    afterNextRender(() => void this.apps.load());
  }
}
