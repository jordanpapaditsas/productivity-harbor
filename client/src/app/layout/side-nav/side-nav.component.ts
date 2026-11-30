import {
  Component,
  OnInit,
  signal,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { MatDrawerMode, MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { PhHamburgerButtonComponent } from '../../shared/components/ph-hamburger-button/ph-hamburger-button.component';
import { HeaderComponent } from '../header/header.component';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { isActive, Router, RouterLink, RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';
import { MenuItem } from '../../core/dto/shared/menu-item';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,

  imports: [
    MatSidenavModule,
    MatListModule,
    MatToolbarModule,
    PhHamburgerButtonComponent,
    HeaderComponent,
    MatTreeModule,
    MatIconModule,
    RouterLink,
    RouterModule,
    MatTooltipModule,
    CommonModule,
  ],
})
export class SideNavComponent implements OnInit {
  mode: MatDrawerMode = 'side';
  menuItems = signal<MenuItem[]>([]);
  subMenuStates = signal<Record<string, boolean>>({});
  isSideNavCollapsed = signal<boolean>(false);
  router = inject(Router);

  ngOnInit() {
    this.initializeMenuItems();

    // TODO refactor, i need to set up for entering app to have active highlighted route visible in menu

    let subItem = this.menuItems().map((x) =>
      x.subItems?.find((y) => y.active),
    );

    this.onMenuItemClick(this.menuItems()[0]);

    if (subItem[0]?.label) {
      let opened = this.isSubMenuOpen(subItem[0]?.label);

      console.log(opened);
    }
  }

  initializeMenuItems() {
    this.menuItems.set([
      // {
      //   icon: 'group_work',
      //   label: 'Menu',
      //   subItems: [
      //     {
      //       icon: 'event_note',
      //       label: 'Kanban',
      //       route: 'kanban',
      //     },
      //   ],
      // },
      {
        icon: 'settings',
        label: 'Settings',
        active: isActive('', this.router),
        subItems: [
          {
            icon: 'people',
            label: 'Users',
            route: 'users-list',
            active: isActive('/users-list', this.router),
          },
          {
            icon: 'supervised_user_circle',
            label: 'Social Media',
            route: 'social-media',
            active: isActive('social-media', this.router),
          },
        ],
      },
    ]);
  }

  onMenuItemClick(item: MenuItem) {
    debugger;
    if (!item.subItems || item.subItems?.length <= 0) {
      return;
    }

    this.subMenuStates.update((states) => ({
      ...states,
      [item.label]: !states[item.label],
    }));
  }

  isSubMenuOpen(itemLabel: string): boolean {
    return this.subMenuStates()[itemLabel]
      ? this.subMenuStates()[itemLabel]
      : false;
  }

  onSubMenuItemClick(item: MenuItem) {
    if (item) {
      this.router.navigate([item.route]);
    }
  }

  onSideNavToggle() {
    this.isSideNavCollapsed.set(!this.isSideNavCollapsed());
  }
}
