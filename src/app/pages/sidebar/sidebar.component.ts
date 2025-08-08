import { CommonModule, NgClass } from '@angular/common';
import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { INavbarData } from './helper';
import { SublevelMenuComponent } from './sublevel-menu.component';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, CommonModule, RouterLinkActive, SublevelMenuComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  menuList: INavbarData[] = [
    // { routerLink: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    {
      routerLink: 'blog',
      label: 'Blog',
      icon: 'fas fa-blog',
      item: [
        {
          routerLink: 'blog/list',
          label: 'List Blog',
        },
        {
          routerLink: 'blog/create',
          label: 'Create Blog',
        },
      ],
    },
    { routerLink: 'features', label: 'Feature', icon: 'fas fa-pencil' },
  ];

  title: string = 'Workroomly';
  logoTitle: string = 'A';

  screenWidth = 0;
  collapsed = true;
  multiple: boolean = false;

  @Output() onToggleSideNav: EventEmitter<SideNavToggle> = new EventEmitter();

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = window.innerWidth;
    if (this.screenWidth <= 768) {
      this.collapsed = false;
      this.onToggleSideNav.emit({
        collapsed: this.collapsed,
        screenWidth: this.screenWidth,
      });
    }
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  toggleCollapse(): void {
    this.collapsed = !this.collapsed;
    this.onToggleSideNav.emit({
      collapsed: this.collapsed,
      screenWidth: this.screenWidth,
    });
  }

  closeSidenav(): void {
    this.collapsed = false;
    this.onToggleSideNav.emit({
      collapsed: this.collapsed,
      screenWidth: this.screenWidth,
    });
  }

  handleClick(item: any): void {
    if (!this.multiple) {
      for (let modelItem of this.menuList) {
        if (item !== modelItem && modelItem.expanded) {
          modelItem.expanded = false;
        }
      }
    }

    item.expanded = !item.expanded;
  }
}

interface SideNavToggle {
  screenWidth: number;
  collapsed: boolean;
}

//fas fa-star
// C:\Users\Josia\Documents\Dev\angular_project\adminDB\node_modules\@fortawesome\fontawesome-free\css\fontawesome.min.css
// node_modules\@fortawesome\fontawesome-free\css\fontawesome.min.css
